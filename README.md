# Projection Latitude Lab

Compare how Mercator and cylindrical equal-area maps stretch local shapes as latitude changes.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/projection-latitude-lab/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

The comparison assumes a spherical Earth. The cylindrical equal-area projection uses the equator as its standard parallel. The local distortion ellipses are magnified for readability. Grid drawings are scaled independently for display. The numeric multipliers compare with a unit circle at the equator.

## Verify

Set the dashed reference latitude independently to compare two positions on both projections. The Mercator scales diverge at the poles, so the model accepts latitudes strictly between −90° and 90°.

Run the following command with Node.js 22 or newer.

    node --test
