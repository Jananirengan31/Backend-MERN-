# RevTrust – 3-page frontend milestone

RevTrust is a React + Vite + Tailwind CSS frontend prototype for organizing product review datasets.

## Included pages
- Customer Overview (`/customer/overview`)
- Product Analyzer (`/customer/product-analyzer`)
- CSV Upload (`/customer/csv-upload`)

## Run locally
1. Open this folder in VS Code.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local URL shown by Vite.

## Notes
- Product URLs are saved as product records only. This prototype does not fetch live Amazon or Flipkart reviews.
- CSV Upload parses CSV files in the browser and saves valid review rows to LocalStorage under `revtrust_reviews`.
- Product records are saved to LocalStorage under `revtrust_products`.
- Overview figures are illustrative demo figures; they are not live marketplace statistics.
- Review-risk analysis and a connected AI model are not included in this three-page milestone.
