let chart;  // Global chart variable

function calculateDerivatives() {
    const input = document.getElementById("functionInput").value;
    const errorDiv = document.getElementById("error");

    try {
        if (input.trim() === "") {
            throw new Error("Please enter a function.");
        }

        // Allow ln(x), e^x etc
        let expression = input
            .replace(/ln/g, "log")
            .replace(/e\^/g, "exp");

        const node = math.parse(expression);

        // Derivatives
        const first = math.simplify(math.derivative(node, 'x')).toString();
        const second = math.simplify(math.derivative(first, 'x')).toString();
        const third = math.simplify(math.derivative(second, 'x')).toString();

        document.getElementById("first").innerText = first;
        document.getElementById("second").innerText = second;
        document.getElementById("third").innerText = third;
        errorDiv.innerText = "";

        // Plot graph
        plotGraph(expression, first);

    } catch (error) {
        errorDiv.innerText = "Invalid function! Use format: sin(x), log(x), exp(x), x^2";

        document.getElementById("first").innerText = "";
        document.getElementById("second").innerText = "";
        document.getElementById("third").innerText = "";

        if (chart) chart.destroy();
    }
}

function plotGraph(originalExpr, firstDerivativeExpr) {

    const xValues = [];
    const yOriginal = [];
    const yDerivative = [];

    for (let x = -10; x <= 10; x += 0.1) {
        try {
            xValues.push(x);
            yOriginal.push(math.evaluate(originalExpr, { x: x }));
            yDerivative.push(math.evaluate(firstDerivativeExpr, { x: x }));
        } catch {
            yOriginal.push(null);
            yDerivative.push(null);
        }
    }

    const ctx = document.getElementById("graph").getContext("2d");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: xValues,
            datasets: [
                {
                    label: "Original Function",
                    data: yOriginal,
                    borderColor: "blue",
                    borderWidth: 2,
                    fill: false,
                },
                {
                    label: "First Derivative",
                    data: yDerivative,
                    borderColor: "red",
                    borderWidth: 2,
                    fill: false,
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                x: {
                    title: { display: true, text: "x" }
                },
                y: {
                    title: { display: true, text: "y" }
                }
            }
        }
    });
}

function clearFields() {
    document.getElementById("functionInput").value = "";
    document.getElementById("first").innerText = "";
    document.getElementById("second").innerText = "";
    document.getElementById("third").innerText = "";
    document.getElementById("error").innerText = "";
    if (chart) chart.destroy();
}