from flask import Blueprint, jsonify, request
from ..models import db, Task
from ..schemas import TaskSchema

bp = Blueprint('tasks', __name__, url_prefix='/tasks')
task_schema = TaskSchema()
tasks_schema = TaskSchema(many=True)

@bp.route('', methods=['POST'])
def create_task():
    json_data = request.get_json() or {}
    errors = task_schema.validate(json_data)
    if errors:
        return jsonify({'errors': errors}), 400
    task = Task(title=json_data['title'], description=json_data.get('description'))
    db.session.add(task)
    db.session.commit()
    return jsonify(task_schema.dump(task)), 201

@bp.route('', methods=['GET'])
def list_tasks():
    tasks = Task.query.order_by(Task.created_at.desc()).all()
    return jsonify(tasks_schema.dump(tasks)), 200

@bp.route('/<int:task_id>', methods=['GET'])
def get_task(task_id):
    task = Task.query.get_or_404(task_id)
    return jsonify(task_schema.dump(task)), 200

@bp.route('/<int:task_id>', methods=['PUT'])
def update_task(task_id):
    task = Task.query.get_or_404(task_id)
    json_data = request.get_json() or {}
    errors = task_schema.validate(json_data, partial=True)
    if errors:
        return jsonify({'errors': errors}), 400
    if 'title' in json_data:
        task.title = json_data['title']
    if 'description' in json_data:
        task.description = json_data['description']
    db.session.commit()
    return jsonify(task_schema.dump(task)), 200

@bp.route('/<int:task_id>', methods=['DELETE'])
def delete_task(task_id):
    task = Task.query.get_or_404(task_id)
    db.session.delete(task)
    db.session.commit()
    return jsonify({'message': 'Task deleted'}), 200
