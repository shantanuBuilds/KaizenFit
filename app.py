from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

current_weight = 72.5
current_workout = "No workout logged"
current_duration = 0

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/dashboard")
def dashboard():
    return render_template(
        "dashboard.html",
        current_weight = current_weight,
        current_workout = current_workout,
        current_duration=current_duration
    )

@app.route("/log-weight", methods=["GET", "POST"])
def log_weight():

    if request.method == "POST":
        global current_weight

        weight = request.form["weight"]
        current_weight = float(weight)

        print("Weight received:", current_weight)

        return redirect(url_for("dashboard"))

    return render_template("log_weight.html")

@app.route("/log-workout", methods=["POST"])
def log_workout():

    global current_workout
    global current_duration

    workout = request.form["workout"]
    duration = request.form["duration"]

    current_workout = workout
    current_duration = int(duration)

    print("Workout received:", current_workout)
    print("Duration received:", current_duration)

    return redirect(url_for("dashboard"))

if __name__ == "__main__":
    app.run(debug=True)