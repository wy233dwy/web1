from flask import Flask, render_template, request, jsonify
import os
import json

app = Flask(__name__)


def load_json(name: str):
    path = os.path.join(os.path.dirname(__file__), 'data', name)
    with open(path, 'r', encoding='utf-8') as f:
        return json.load(f)


@app.route('/')
def home():
    return render_template('home.html', page='home')


@app.route('/science')
def science():
    facts = load_json('eco_facts.json')
    return render_template('science.html', facts=facts, page='science')


@app.route('/science/<int:id>')
def science_detail(id):
    facts = load_json('eco_facts.json')
    fact = next((f for f in facts if f['id'] == id), None)
    if not fact:
        return render_template('404.html'), 404
    return render_template('science_detail.html', fact=fact, page='science')


@app.route('/calculator')
def calculator():
    return render_template('calculator.html', page='calculator')


@app.route('/api/calc', methods=['POST'])
def api_calc():
    data = request.get_json() or {}

    def fget(key):
        try:
            return float(data.get(key, 0) or 0)
        except Exception:
            return 0.0

    km_car = fget('km_car')
    km_bus = fget('km_bus')
    km_rail = fget('km_rail')
    km_flight = fget('km_flight')
    kwh = fget('kwh')
    beef = fget('beef')
    pork = fget('pork')
    chicken = fget('chicken')
    veg = fget('veg')

    factors = {
        'car': 0.18,
        'bus': 0.08,
        'rail': 0.04,
        'flight': 0.255,
        'electricity': 0.59,
        'beef': 27.0,
        'pork': 12.0,
        'chicken': 6.9,
        'veg': 2.0,
    }

    travel = km_car * factors['car'] + km_bus * factors['bus'] + km_rail * factors['rail'] + km_flight * factors['flight']
    energy = kwh * factors['electricity']
    diet = beef * factors['beef'] + pork * factors['pork'] + chicken * factors['chicken'] + veg * factors['veg']
    total = travel + energy + diet

    suggestions = []
    if km_car > 0:
        suggestions.append('用公交/地铁替代部分驾车出行')
    if km_flight > 0:
        suggestions.append('尽量减少短途航班，优先高铁/铁路')
    if kwh > 0:
        suggestions.append('更换节能灯具与高效电器')
    if beef > 0:
        suggestions.append('降低红肉比例，增加植物性饮食')

    return jsonify({
        'total_kgco2': round(total, 2),
        'breakdown': {
            'travel': round(travel, 2),
            'energy': round(energy, 2),
            'diet': round(diet, 2),
        },
        'suggestions': suggestions,
    })


@app.route('/map')
def map_page():
    points = load_json('map_points.json')
    return render_template('map.html', points=points, page='map')


@app.route('/map/<int:id>')
def map_detail(id):
    points = load_json('map_points.json')
    point = next((p for p in points if p['id'] == id), None)
    if not point:
        return render_template('404.html'), 404
    return render_template('map_detail.html', point=point, page='map')


@app.route('/cases')
def cases():
    items = load_json('cases.json')
    return render_template('cases.html', cases=items, page='cases')


@app.route('/cases/<id>')
def case_detail(id):
    items = load_json('cases.json')
    item = next((c for c in items if str(c.get('id')) == str(id)), None)
    status = 200 if item else 404
    return render_template('case_detail.html', item=item, page='cases'), status


@app.route('/about')
def about():
    return render_template('about.html', page='about')


if __name__ == '__main__':
    app.run(debug=True)

