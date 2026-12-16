# Supplement RFQ builder

Prepare a first-pass request for quotation (RFQ) for dietary supplements. A buyer can use the same order assumptions with several suppliers and review what each price covers.

[Open the builder](https://aidacru.github.io/supplement-rfq-builder/)

## Use the worksheet

1. Choose a product category, format, formula route and target market.
2. Choose how the product will be sold. Enter the number of servings in one retail pack and the quantity of finished packs for the first run.
3. Select any extra questions about samples, testing or a second order volume.
4. Read the live draft. Copy it to the clipboard or download a UTF-8 text file. Review any `[open]` fields before sharing it yourself.

**Load example** replaces the current draft with hypothetical planning values. **Clear** resets the worksheet. The example is illustrative and does not represent prices, minimum order quantities or guaranteed capabilities.

### What gets calculated

Total servings equal finished retail packs multiplied by servings per pack. For example, 800 boxes of 15 single-serving sticks require 12,000 sticks. The optional second quote uses 1,600 finished boxes. These figures exclude production overage, extra sample packs and losses.

Count servings separately from pieces. A two-piece serving in a bottle of 60 gummies gives 30 servings per finished pack. A box of single-serving units assumes one unit for each serving. For a different pack arrangement, clarify the breakdown in the exported text.

The tool accepts 1–10,000 servings per pack and 1–10,000,000 finished packs per order, in whole numbers without separators. These input limits are for the calculator only. The other category and other market choices stay open so you can supply details after export.

Before sharing the brief, confirm the ingredient specification, amount per serving, target country, actual delivery point and any required packaging or labeling details. Compare alternatives using equivalent formula and delivery assumptions.

## Run locally

Open `index.html` in a current browser with JavaScript enabled. Keep `app.js` and `styles.css` alongside it. No build step, installation, tracking script or external font is required. The worksheet uses standard browser APIs for preview, clipboard access and text downloads. If clipboard access is blocked, use the selected text or TXT download.

The worksheet processes entries in the browser. It has no submission endpoint and uses no local storage. Copying or downloading creates a separate copy under your control. The optional Aidacru links carry fixed referral tags and never include any worksheet values.

## Quick checks

- Load the example. Check for 12,000 individual sticks and a request for 1,600 packs at the second volume.
- Switch to gummies. The previous packaging should clear and the stick count should disappear.
- Enter a fractional quantity. Both export controls should be disabled until the value is corrected or cleared.
- Clear the worksheet. An incomplete file should download as `supplement-rfq-draft.txt` with open fields marked.

[Read the guide to comparing supplement quotes](https://aidacru.com/resources/how-to-compare-supplement-manufacturers-with-one-rfq/?utm_source=github&utm_medium=referral&utm_campaign=buyer_tools&utm_content=rfq_guide)

