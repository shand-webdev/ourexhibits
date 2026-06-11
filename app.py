import os
from flask import Flask, render_template, jsonify, request

app = Flask(__name__)

# Refactored database of projects representing Metal, Glass, Installations, and Our Products.
EXHIBITS_DATA = [
    {
        "id": "PROJECT-01",
        "title": "Kinetic Titanium Facade",
        "category": "Metal",
        "date": "2025",
        "location": "1Shanthiroad, Bangalore",
        "dimensions": "4800 x 3600 x 1200 mm",
        "material": "Corten Steel, Nitinol Shape-Memory Alloys",
        "weight": "840 kg",
        "description": "An architectural partition of interlocking titanium cells that adapt to environmental changes, utilizing thermal reactive alloys to regulate ventilation and spatial opacity.",
        "image": "/static/images/exhibit_1.png"
    },
    {
        "id": "PROJECT-02",
        "title": "Tempered Glass Refractive Pavilion",
        "category": "Glass",
        "date": "2026",
        "location": "Jaaga, Bangalore",
        "dimensions": "2000 x 2000 x 3000 mm",
        "material": "Borosilicate Glass, Dichroic Layering, Focused Optics",
        "weight": "1120 kg",
        "description": "A structural glass installation exploring public spatial bounds. Generates focused, shifting light pathways mapped dynamically against occupant motion.",
        "image": "/static/images/exhibit_2.png"
    },
    {
        "id": "PROJECT-03",
        "title": "Modular Polymeric Structural Canopy",
        "category": "Installations",
        "date": "2025",
        "location": "IFA Commission, Bangalore",
        "dimensions": "3200 x 3200 x 5000 mm",
        "material": "Recycled PETG, Micro-Conductive Fibers",
        "weight": "340 kg",
        "description": "A recursive, lightweight canopy fabricated from high-strength bio-polymer strands. Integrates micro-conductive fibers to sense and illuminate ambient physical interaction paths.",
        "image": "/static/images/exhibit_3.png"
    },
    {
        "id": "PROJECT-04",
        "title": "Magnetic Tension Balancing Balustrade",
        "category": "Metal",
        "date": "2026",
        "location": "Gallery Ske, Bangalore",
        "dimensions": "1500 x 1500 x 800 mm",
        "material": "Machined Steel, Neodymium Permanent Magnets",
        "weight": "480 kg",
        "description": "A structural design study demonstrating magnetic equilibrium. Suspends a solid metal component in absolute tension, shifting physical alignments in response to structural vibrations.",
        "image": "/static/images/exhibit_4.png"
    },
    {
        "id": "PROJECT-05",
        "title": "Architectural Pneumatic Membrane",
        "category": "Installations",
        "date": "2025",
        "location": "NGMA, Bangalore",
        "dimensions": "6000 x 1200 x 2400 mm",
        "material": "Anodized Aluminum, High-Elasticity Silicone Membranes",
        "weight": "620 kg",
        "description": "A kinetic architectural installation that expands and contracts, simulating organic breathing movements to investigate structural volume scaling in compact urban spaces.",
        "image": "/static/images/exhibit_5.png"
    },
    {
        "id": "PRODUCT-01",
        "title": "Lumina Kinetic Pendant Light",
        "category": "Our Products",
        "date": "2026",
        "location": "Studio Workshop, Bangalore",
        "dimensions": "600 x 600 x 900 mm",
        "material": "Polished Brass, Servo Mechanics, Integrated LED Array",
        "weight": "12 kg",
        "description": "A ceiling-mounted kinetic pendant lamp that slowly unfolds its brass petals to adjust light diffusion and spatial mood based on room acoustics.",
        "image": "/static/images/product_1.png"
    }
]

@app.route("/")
def archive():
    return render_template("archive.html", exhibits=EXHIBITS_DATA)

@app.route("/research")
def research():
    return render_template("research.html")

@app.route("/philosophy")
def philosophy():
    return render_template("philosophy.html")

@app.route("/contact")
def contact():
    return render_template("contact.html")

@app.route("/api/contact", methods=["POST"])
def api_contact():
    data = request.json or request.form
    name = data.get("name")
    email = data.get("email")
    org = data.get("organization")
    message = data.get("message")
    project_interest = data.get("exhibit_interest", "General Inquiry")

    if not name or not email or not message:
        return jsonify({
            "status": "error",
            "message": "Missing required contact details."
        }), 400

    print(f"[OURWAYS STUDIO] New project inquiry received:")
    print(f"  Sender: {name} ({email}) - Org: {org}")
    print(f"  Project Interest: {project_interest}")
    print(f"  Details: {message}")

    return jsonify({
        "status": "success",
        "transmission_id": f"PRJ-{os.urandom(4).hex().upper()}",
        "message": f"Project brief registered. Thank you, {name}. A studio designer will establish contact shortly."
    })

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
