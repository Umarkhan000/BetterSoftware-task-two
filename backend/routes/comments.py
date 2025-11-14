from flask import Blueprint, jsonify, request
from ..models import db, Task, Comment
from ..schemas import CommentSchema

bp = Blueprint('comments', __name__, url_prefix='/comments')
comment_schema = CommentSchema()
comments_schema = CommentSchema(many=True)

@bp.route('/task/<int:task_id>', methods=['POST'])
def create_comment(task_id):
    Task.query.get_or_404(task_id)
    json_data = request.get_json() or {}
    json_data['task_id'] = task_id
    errors = comment_schema.validate(json_data)
    if errors:
        return jsonify({'errors': errors}), 400
    comment = Comment(task_id=task_id, body=json_data['body'], author=json_data.get('author'))
    db.session.add(comment)
    db.session.commit()
    return jsonify(comment_schema.dump(comment)), 201

@bp.route('/task/<int:task_id>', methods=['GET'])
def list_comments_for_task(task_id):
    Task.query.get_or_404(task_id)
    comments = Comment.query.filter_by(task_id=task_id).order_by(Comment.created_at.asc()).all()
    return jsonify(comments_schema.dump(comments)), 200

@bp.route('/<int:comment_id>', methods=['GET'])
def get_comment(comment_id):
    comment = Comment.query.get_or_404(comment_id)
    return jsonify(comment_schema.dump(comment)), 200

@bp.route('/<int:comment_id>', methods=['PUT'])
def update_comment(comment_id):
    comment = Comment.query.get_or_404(comment_id)
    json_data = request.get_json() or {}
    errors = comment_schema.validate(json_data, partial=True)
    if errors:
        return jsonify({'errors': errors}), 400
    if 'body' in json_data:
        comment.body = json_data['body']
    if 'author' in json_data:
        comment.author = json_data['author']
    db.session.commit()
    return jsonify(comment_schema.dump(comment)), 200

@bp.route('/<int:comment_id>', methods=['DELETE'])
def delete_comment(comment_id):
    comment = Comment.query.get_or_404(comment_id)
    db.session.delete(comment)
    db.session.commit()
    return jsonify({'message': 'Comment deleted'}), 200
