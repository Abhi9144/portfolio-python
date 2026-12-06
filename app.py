from flask import Flask, render_template, Response
from portfolio_data import PORTFOLIO_DATA
import json

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/portfolio-data.js")
def portfolio_data_js():
    payload = json.dumps(PORTFOLIO_DATA, ensure_ascii=False)
    return Response("window.PORTFOLIO_DATA = " + payload + ";", mimetype="application/javascript")

if __name__ == "__main__":
    app.run(debug=True)
