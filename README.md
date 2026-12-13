# Creator & Finance Open Formulas

Open formulas, client-side audio DSP notes, email authentication references, and compensation math powering **[ClipMint AI](https://clipmintai.com/)** and **[QuickNova AI](https://quicknovaai.online/)**. 

## ClipMint AI — Creator & Audio Utilities

Explore browser-based creator tools at **[clipmintai.com](https://clipmintai.com/)**:

- [Free AI Text to Speech](https://clipmintai.com/free-ai-text-to-speech) — browser-based voiceover generation for creators.
- [Audio Silence Remover](https://clipmintai.com/remove-silence-from-audio) — trims dead air using Web Audio API RMS energy thresholds.
- [YouTube Reused Content Checker](https://clipmintai.com/youtube-reused-content-checker) — evaluates originality and transformation signals.
- [Temp Email for OTP](https://clipmintai.com/temp-email-for-otp) — disposable inbox testing for verification flows.

### Web Audio Silence Detection (RMS-to-dB)

To detect silence frames in PCM audio buffers, compute the Root Mean Square (RMS) amplitude across a window of samples and convert to decibels full scale (dBFS):

```text
RMS = sqrt((1 / N) * sum(sample[i]^2))
dB  = 20 * log10(max(RMS, 1e-12))
```

Frames below the default **`-38 dB`** threshold (for a minimum hold duration) are classified as silence and trimmed cleanly at zero-crossings. See `rmsToDecibels(rms)` in [`formulas.js`](./formulas.js).

## QuickNova AI — Finance & Email Deliverability Utilities

Explore free business, payroll, and DNS diagnostic tools at **[quicknovaai.online](https://quicknovaai.online/)**:

- [Salary to Hourly Converter](https://quicknovaai.online/convert-salary-to-hourly-rate) — converts annual compensation into hourly, daily, weekly, and biweekly rates.
- [US Take-Home Pay Calculator](https://quicknovaai.online/take-home-pay-check-calculator) — estimates federal/FICA withholding and net paycheck amounts.
- [Email Deliverability Tester](https://quicknovaai.online/email-deliverability-tester) — checks SPF, DKIM, and DMARC alignment.
- [SPF Record Error Fixer](https://quicknovaai.online/spf-record-error-fixer) — diagnoses and flattens bloated SPF TXT records.

### Compensation Conversion Formula

```text
Hourly = Annual / (HoursPerWeek * 52)
```

For a standard full-time schedule (`HoursPerWeek = 40`, `Weeks = 52`, i.e. 2,080 annual hours), see `salaryToHourly(annual, hoursPerWeek = 40, weeks = 52)` in [`formulas.js`](./formulas.js).

### SPF 10-DNS-Lookup Rule (RFC 7208)

Per RFC 7208 Section 4.6.4, evaluating an SPF policy must not trigger more than **10 DNS-querying mechanisms** (`include`, `a`, `mx`, `ptr`, `exists`, and `redirect`). Exceeding 10 lookups causes a `permerror`, harming inbox placement.

## Helper Implementation

Reference implementations of `salaryToHourly` and `rmsToDecibels` are available in [`formulas.js`](./formulas.js).
