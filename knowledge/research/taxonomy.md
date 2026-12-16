---json
{
 "updated": "2026-12-16",
 "directions": [],
 "patterns": [],
 "id": "research-taxonomy",
 "title": "Taxonomy: horizon, kind, stance and confidence",
 "kind": "research-source",
 "horizon": "recommendation",
 "summary": "Definitions and decision rules for the five-way horizon split (observed, emerging, forecast, gap, recommendation), plus how kind, stance and confidence are assigned. Use it to classify any new knowledge file.",
 "stance": "n/a",
 "confidence": "high",
 "sources": [
  {
   "label": "Source record for the 2027 UI/UX report",
   "url": "internal:knowledge/research/sources/2027-uiux-report.md",
   "tier": "internal"
  }
 ]
}
---
# Taxonomy

The fields below are the `KnowledgeMeta` fields. Assign them in this order: kind, horizon, evidence, confidence, stance.

## Horizon (what the claim is)
- **observed**: something that exists and was seen in shipped products, in a standard, or in published research. Test: can you point at the artifact? A forecast quoting an observation is still a forecast.
- **emerging**: shipping in a few places or in draft, with no consolidated practice (for example a new CSS property or a young convention). Test: at least one real instance exists, but a wrong guess about its future is plausible.
- **forecast**: a prediction about 2027 or later with no shipped instance covering the claim. Never write it as present tense.
- **gap**: something this library does not know and could find out. Must say what evidence would close it.
- **recommendation**: our instruction to a builder, derived from the above. Must be testable. Its horizon is about the advice, not about the evidence under it.

## Kind
research-source (records and method), principle (cross-cutting rule), trend (a row of the report's matrix), case-study (one product), ux-pattern (a recurring interaction solution), accessibility (standards-based rules), typography, agentic-ux (AI in the interface). Pick the narrowest kind that fits; do not duplicate a claim across kinds, link by id in prose instead.

## Confidence
- **high**: normative text (W3C), or a primary source read first-hand, or two independent primary sources that agree.
- **medium**: one primary source known only through a secondary summary; two independent secondary sources; any number reported second-hand (cap).
- **low**: a single agency or vendor blog, a community token extraction, one opinion piece, any forecast, any concept or gallery shot. A concept can never exceed low; the manifest build enforces this for references.
- For a gap file, confidence is how sure we are that the gap is real in this corpus.

## Stance
- **adopt**: evidence at medium or above and low cost of being wrong.
- **adopt-selectively**: valid only in a named context, or evidence is thin but harm is limited.
- **experiment**: emerging or forecast; ship behind a flag and measure.
- **avoid**: documented harm or a failure mode.
- **n/a**: descriptive files (sources, taxonomy, gaps, case studies).

## Choosing between them
1. Can you open the standard, the product or the study? Yes: observed. No: continue.
2. Is there at least one shipped instance? Yes: emerging. No: forecast.
3. Are you telling the reader what to do? recommendation, and name the observed evidence beneath it in the Evidence section.
4. Do you lack the evidence? Write it as a gap, not as a weak claim.
5. Recompute confidence from the weakest load-bearing source, not the strongest.

## Report-specific mapping
The report's matrix labels map as: "2026 Observed" to observed (but re-grade confidence), "2026-2027" to emerging, "2027 Forecast" and "2027+ Forecast" to forecast, "2025-2026" fads to observed with stance avoid. Its Adopt now, Adopt, Adopt selectively, Pilot carefully, Use sparingly, Avoid map to adopt, adopt, adopt-selectively, experiment, adopt-selectively, avoid.
