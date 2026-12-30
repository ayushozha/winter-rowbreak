# Rowbreak

Audit out-of-sample regression error with a holdout that keeps training rows and evaluation rows separate.

Built for [Strela Challenge](https://www.kaggle.com/competitions/strela-challenge).

## Run locally

Run `python -m http.server 8000` in this folder. Open http://localhost:8000 in a browser. Run `node --test engine.test.mjs` for unit tests.

## Method

The interface fits an intercept and one ridge coefficient on synthetic rows. Move the split or increase regularization to see how file-order holdout error changes. The Python runner fits a multivariate variant using common numeric columns, training-only median imputation, interquartile scaling, winsorization and signed quadratic terms. It reports an RMSE diagnostic against the training-mean baseline. File order is only a proxy and is not assumed to reveal the hidden calendar. No effort is made to identify sources or timestamps.

Install NumPy and pandas with a Parquet reader when needed. Run python fit.py PATH_TO_RELEASE with train, test and sample_submission tables in CSV or Parquet. Output follows the sample’s ID order and requires an ID and a single prediction column.

## Scope

Individual Kaggle entry only. Confirm eligibility, competition-only data restrictions and disclosure terms. Run the model against the released train, test and sample submission files and verify the output schema. No competition tables are distributed. This is an anonymized benchmark experiment with no market or trading use.

The browser examples are synthetic. No credentials or external requests are needed for the demo. OpenAI Codex developed this project. The code is released under MIT. Fonts remain under their accompanying OFL licenses.
