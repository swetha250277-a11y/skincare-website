let selectedSkin = "";

// Handle skin selection
function selectSkin(type, element) {
    selectedSkin = type;

    let options = document.querySelectorAll(".option");
    options.forEach(opt => opt.classList.remove("active"));

    element.classList.add("active");
}

// Generate routine
function showRoutine() {
    let concern = document.getElementById("concern").value;
    let result = document.getElementById("result");

    if (!selectedSkin || !concern) {
        result.innerHTML = "<p>Please select skin type and concern!</p>";
        return;
    }

    let morning = "";
    let night = "";
    let products = "";

    // Skin type logic
    if (selectedSkin === "oily") {
        morning = "Foam Cleanser → Toner → Oil-free Moisturizer → Sunscreen";
        night = "Cleanser → Serum → Gel Moisturizer";
    } 
    else if (selectedSkin === "dry") {
        morning = "Gentle Cleanser → Hydrating Serum → Moisturizer → Sunscreen";
        night = "Cleanser → Nourishing Serum → Thick Moisturizer";
    } 
    else if (selectedSkin === "combination") {
        morning = "Cleanser → Toner → Light Moisturizer → Sunscreen";
        night = "Cleanser → Serum → Moisturizer";
    }

    // Concern logic
    if (concern === "acne") {
        products = "Salicylic Acid Cleanser, Niacinamide Serum, Oil-free Moisturizer";
    } 
    else if (concern === "dull") {
        products = "Vitamin C Serum, Exfoliating Toner, Brightening Moisturizer";
    } 
    else if (concern === "sensitive") {
        products = "Aloe Vera Gel, Fragrance-free Cleanser, Ceramide Moisturizer";
    }

    result.innerHTML = `
        <div class="card">
            <h2>🌞 Morning Routine</h2>
            <p>${morning}</p>
        </div>

        <div class="card">
            <h2>🌙 Night Routine</h2>
            <p>${night}</p>
        </div>

        <div class="card">
            <h2>💄 Recommended Products</h2>
            <p>${products}</p>
        </div>
    `;
}