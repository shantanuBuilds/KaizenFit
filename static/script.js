const openWeightModal = document.getElementById("open-weight-modal");
const weightModal = document.getElementById("weight-modal");
const closeWeightModal = document.getElementById("close-weight-modal");
const cancelWeightModal = document.getElementById("cancel-weight-modal");

if (openWeightModal && weightModal) {
    openWeightModal.addEventListener("click", function () {
        weightModal.style.display = "flex";
    });

    closeWeightModal.addEventListener("click", function () {
        weightModal.style.display = "none";
    });

    cancelWeightModal.addEventListener("click", function () {
        weightModal.style.display = "none";
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            weightModal.style.display = "none";
        }
    });
}


const openWorkoutModal = document.getElementById("open-workout-modal");
const workoutModal = document.getElementById("workout-modal");
const closeWorkoutModal = document.getElementById("close-workout-modal");
const cancelWorkoutModal = document.getElementById("cancel-workout-modal");

if (openWorkoutModal && workoutModal) {
    openWorkoutModal.addEventListener("click", function () {
        workoutModal.style.display = "flex";
    });

    closeWorkoutModal.addEventListener("click", function () {
        workoutModal.style.display = "none";
    });

    cancelWorkoutModal.addEventListener("click", function () {
        workoutModal.style.display = "none";
    });
}