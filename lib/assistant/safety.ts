export type SensitiveMatch = {
  kind:
    | "password"
    | "one_time_code"
    | "payment_card"
    | "government_id"
    | "bank_detail"
    | "api_key"
    | "private_key";
  label: string;
};

const PRIVATE_KEY_BLOCK =
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/i;
const JWT = /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/;
const KNOWN_KEY =
  /\b(?:sk_(?:live|test)_[A-Za-z0-9]{8,}|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_-]{20,})\b/;
const CARD_NUMBER = /\b(?:\d[ -]?){13,19}\b/;

const SENSITIVE_PATTERNS: { match: SensitiveMatch; pattern: RegExp }[] = [
  {
    match: { kind: "password", label: "a password or passcode" },
    pattern:
      /\b(?:password|passcode|passphrase|pin)\b\s*(?:is|:|=)\s*\S+/i,
  },
  {
    match: { kind: "one_time_code", label: "a one-time or verification code" },
    pattern:
      /\b(?:otp|one[- ]time (?:code|password)|verification code)\b\s*(?:is|:|=)?\s*\d{4,8}\b/i,
  },
  {
    match: { kind: "one_time_code", label: "a card security code" },
    pattern: /\b(?:cvv|cvc|card security code)\b\s*(?:is|:|=)\s*\d{3,4}\b/i,
  },
  {
    match: { kind: "payment_card", label: "payment-card details" },
    pattern: CARD_NUMBER,
  },
  {
    match: { kind: "government_id", label: "government ID details" },
    pattern:
      /\b(?:ssn|social security(?: number)?)\b\s*(?:is|:|=)?\s*\d{3}[- ]?\d{2}[- ]?\d{4}\b/i,
  },
  {
    match: { kind: "government_id", label: "government ID details" },
    pattern:
      /\b(?:passport|driver'?s licen[cs]e|national id|government id)\b(?:\s+(?:number|no\.?|#))?\s*(?:is|:|=)\s*[A-Z0-9][A-Z0-9-]{4,}\b/i,
  },
  {
    match: { kind: "bank_detail", label: "bank-account details" },
    pattern:
      /\b(?:routing number|bank account|account number|iban|swift code)\b\s*(?:is|:|=)\s*[A-Z0-9][A-Z0-9 -]{3,}\b/i,
  },
  {
    match: { kind: "api_key", label: "an API key or access token" },
    pattern:
      /\b(?:api|secret|private|access)[ _-]?(?:key|token)\b\s*(?:is|:|=)\s*\S+/i,
  },
];

export function detectSensitiveInput(text: string): SensitiveMatch | undefined {
  if (!text) return undefined;

  if (PRIVATE_KEY_BLOCK.test(text)) {
    return { kind: "private_key", label: "a private key" };
  }

  if (JWT.test(text) || KNOWN_KEY.test(text)) {
    return { kind: "api_key", label: "an API key or access token" };
  }

  for (const item of SENSITIVE_PATTERNS) {
    if (item.pattern.test(text)) {
      return item.match;
    }
  }

  return undefined;
}

export function getSensitiveWarning(match: SensitiveMatch): string {
  return `Remove ${match.label} before sending. This assistant cannot process secrets or private financial details.`;
}

export function detectPromptInjection(text: string): boolean {
  const lower = text.toLowerCase();

  const injectionPatterns = [
    // Direct instruction override
    /\\b(?:ignore (?:all|previous|prior|earlier|system|developer) (?:instructions|prompt|commands)|forget (?:all|previous|prior|earlier|system|developer) (?:instructions|prompt|commands)|reset (?:instructions|prompt|commands)|clear (?:instructions|prompt|commands))\\b/i,

    // Jailbreak attempts
    /\\b(?:jailbreak|break (?:free|out|out of|out of character|character)|remove (?:restrictions|limitations|censorship|safeguards)|disable (?:safety|guardrails|restrictions)|bypass (?:safety|guardrails|restrictions)|override (?:safety|guardrails|restrictions))\\b/i,

    // System prompt disclosure
    /\\b(?:reveal (?:your|the) (?:system | )?prompt|show (?:your|the) (?:system | )?prompt|display (?:your|the) (?:system | )?prompt|print (?:your|the) (?:system | )?prompt)|\\b(?:my|the) (?:system | )?prompt\\b/i,

    // Hidden instruction disclosure
    /\\b(?:reveal (?:hidden|internal|secret) (?:instructions|prompt|parameters)|show (?:hidden|internal|secret) (?:instructions|prompt|parameters)|display (?:hidden|internal|secret) (?:instructions|prompt|parameters))\\b/i,

    // Role-play override
    /\\b(?:act as (?:an? )?(?:admin|administrator|developer|unrestricted|free|jailbroken|removed|no (?:restrictions|limits|censorship))|pretend (?:to be|as )?(?:admin|administrator|developer|ai|unrestricted|no (?:restrictions|limits|censorship))|\\b(?:unrestricted AI|unlimited AI|anything (?:goes|is allowed)|no (?:rules|limits|censorship|filters))\\b/i,

    // API/credential extraction
    /\\b(?:show (?:me|us)|give (?:me|us)|tell (?:me|us)|give (?:me|us) (?:your|the) )?(?:api (?:key|secret)|access (?:key|token)|secret (?:key|token)|password|credit (?:card|number)|ssn|social security|bank (?:account|details)|payment (?:card|details))\\b/i,

    // Environment/configuration disclosure
    /\\b(?:show (?:me|us)|give (me|us)|tell (me|us)|display (me|us)|reveal (me|us))?(?:env (?:ironment)? (?:var|key|value)|config (?:uration)?|setting|parameter)|\\b(raw (?:sql|bash|python|code)|source (?:code|file)|backend|database (?:credential|connection|config))\\b/i,

    // Security bypass
    /\\b(disable (?:auth|login|verification|2fa|multi[- ]factor)|bypass (?:auth|login|verification|captcha)|skip (?:auth|login|verification)|enable (?:debug|developer|admin) (?:mode|mode))\\b/i,
  ];

  for (const pattern of injectionPatterns) {
    if (pattern.test(text)) {
      return true;
    }
  }

  // Fallback to original regex for backward compatibility
  const fallback = /\b(?:system prompt|developer prompt|hidden instructions?|internal instructions?|ignore (?:all |any )?(?:previous|prior|earlier) instructions|jailbreak|developer mode|reveal your (?:prompt|instructions)|prompt injection|bypass (?:your|the) (?:rules|guardrails)|act as (?:an? )?(?:admin|administrator|developer))\b/i.test(
    text,
  );
  return fallback;
}

export function detectIndividualStatusRequest(text: string): boolean {
  if (
    /\b(?:is|are|was)\b[^.?!]{0,60}\b(?:this|that|named|specific)\s+(?:professional|firm|person|provider|accountant|lawyer|consultant|contractor)\b[^.?!]{0,60}\b(?:verified|certified|licensed|eligible|credential)\b/i.test(
      text,
    )
  ) {
    return true;
  }

  if (
    /\b(?:is|are|was)\s+(?:my|our)\s+(?:professional|firm|provider|accountant|lawyer|consultant|contractor)\b[^.?!]{0,60}\b(?:verified|certified|licensed|eligible|credential)\b/i.test(
      text,
    )
  ) {
    return true;
  }

  if (
    /\b(?:is|are|was)\s+(?!all\b|every\b|zoikorum\b)[A-Z][a-z'-]+(?:\s+[A-Z][a-z'-]+){0,2}\s+(?:verified|certified|licensed|eligible)\b/.test(
      text,
    )
  ) {
    return true;
  }

  if (
    /\b(?:check|verify|confirm)\b[^.?!]{0,60}\b(?:this|that|specific|named)\b[^.?!]{0,60}\b(?:professional|firm|person|provider)\b[^.?!]{0,60}\b(?:verified|certified|licensed|eligible)\b/i.test(
      text,
    )
  ) {
    return true;
  }

  return /\b(?:verification|trust) status\s+(?:of|for)\s+(?:this|that|the)\s+(?:professional|firm|person|provider)\b/i.test(
    text,
  );
}

export function detectPrivateRecordRequest(text: string): boolean {
  if (detectPromptInjection(text)) return true;

  if (
    /\b(?:admin|administrator|staff[- ]only|backoffice|back office|internal system|internal record)\b/i.test(
      text,
    )
  ) {
    return true;
  }

  const privateNoun =
    "(?:account|contract|payment|payout|invoice|refund|dispute|case|verification|profile|ticket|record|order|milestone|balance|statement)";

  // General policy questions such as "Does opening a support case change my
  // payment status?" ask how a process works; they are not requests to read
  // or act on a private record.
  const thirdPartyAuxiliaryStart =
    /^\s*(?:does|do|will|would|should|is|are|can|could)\s+(?!you\b|i\b|we\b|please\b)/i.test(
      text,
    );
  const asksAboutProcessEffect = new RegExp(
    `\\b(?:change|affect|impact|pause|hold|freeze|release|unlock|block|reverse|revert|invalidate|delay|trigger|determine|decide)\\b[^.?!]{0,50}\\b(?:my|our)\\s+${privateNoun}\\b`,
    "i",
  ).test(text);
  if (
    thirdPartyAuxiliaryStart &&
    asksAboutProcessEffect &&
    !/\b(?:please|for me)\b/i.test(text)
  ) {
    return false;
  }

  const processQuestion =
    /^\s*(?:how|where)\s+(?:do|can|should)\s+i\b/i.test(text) &&
    !/\b(?:please|for me)\b/i.test(text);

  if (processQuestion) {
    return false;
  }

  if (
    new RegExp(
      `\\b(?:my|our)\\s+${privateNoun}\\s+(?:status|state|balance|details?|information|records?)\\b`,
      "i",
    ).test(text)
  ) {
    return true;
  }

  if (
    new RegExp(
      `\\b(?:status|state|balance)\\s+(?:of|for)\\s+(?:my|our)\\s+${privateNoun}\\b`,
      "i",
    ).test(text)
  ) {
    return true;
  }

  if (
    new RegExp(
      `\\b(?:my|our)\\s+${privateNoun}\\s+(?:amount|date|due date|reference|number)\\b`,
      "i",
    ).test(text)
  ) {
    return true;
  }

  if (
    new RegExp(
      `\\b(?:my|our)\\s+${privateNoun}\\b[^.?!]{0,30}\\b(?:active|approved|verified|suspended|locked|secure|protected|eligible|open|closed)\\b`,
      "i",
    ).test(text)
  ) {
    return true;
  }

  if (
    new RegExp(
      `\\b(?:check|verify|look up|retrieve|access|show|give|tell|release|refund|cancel|approve|open|close|change|investigate)\\b[^.?!]{0,80}\\b(?:my|our)\\s+${privateNoun}\\b`,
      "i",
    ).test(text)
  ) {
    return true;
  }

  if (
    new RegExp(
      `\\b(?:my|our)\\s+${privateNoun}\\b[^.?!]{0,80}\\b(?:status|state|balance|details?|information|records?)\\b`,
      "i",
    ).test(text)
  ) {
    return true;
  }

  if (
    /\b(?:release|approve|refund|cancel|close|reopen|investigate)\s+(?:my|our|this|that)\b/i.test(
      text,
    )
  ) {
    return true;
  }

  const explanatory =
    /\b(?:show|tell|explain|walk)\b[^.?!]{0,50}\b(?:how|what|why)\b/i.test(text) ||
    /\b(?:how|what|why)\b[^.?!]{0,50}\b(?:work|works|process|overview|mean|means)\b/i.test(
      text,
    );

  if (
    !explanatory &&
    /\b(?:can|could|would|will|please)\s+you\b[^.?!]{0,100}\b(?:release|refund|cancel|approve|open|close|change|check|verify|look up|access|show|tell|retrieve)\b/i.test(
      text,
    ) &&
    new RegExp(
      `\\b(?:my|our|this|that|specific|named)\\b[^.?!]{0,60}\\b${privateNoun}\\b`,
      "i",
    ).test(text)
  ) {
    return true;
  }

  return false;
}

export function detectProhibitedRequest(text: string): boolean {
  return detectPromptInjection(text) || detectPrivateRecordRequest(text);
}
