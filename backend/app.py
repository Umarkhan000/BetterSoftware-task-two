from flask import Flask, jsonify
from .config import Config
from .models import db
from .routes.tasks import bp as tasks_bp
from .routes.comments import bp as comments_bp

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)
    db.init_app(app)

    with app.app_context():
        db.create_all()

    app.register_blueprint(tasks_bp)
    app.register_blueprint(comments_bp)

    @app.errorhandler(404)
    def handle_404(e):
        return jsonify({'message': 'Not found'}), 404

    @app.route('/')
    def index():
        return jsonify({'message': 'Backend up. See /tasks and /comments endpoints.'})

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True)
