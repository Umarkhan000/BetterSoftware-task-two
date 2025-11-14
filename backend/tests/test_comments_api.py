def test_create_task_and_comment(client):
    # create task
    rv = client.post('/tasks', json={'title': 'Test Task', 'description': 'desc'})
    assert rv.status_code == 201
    task = rv.get_json()
    task_id = task['id']

    # create comment
    rv = client.post(f'/comments/task/{task_id}', json={'body': 'First comment', 'author': 'Alice'})
    assert rv.status_code == 201
    comment = rv.get_json()
    assert comment['body'] == 'First comment'
    assert comment['author'] == 'Alice'
    assert comment['task_id'] == task_id

    # list comments
    rv = client.get(f'/comments/task/{task_id}')
    assert rv.status_code == 200
    comments = rv.get_json()
    assert isinstance(comments, list)
    assert len(comments) == 1

def test_update_and_delete_comment(client):
    rv = client.post('/tasks', json={'title': 'Task 2'})
    task = rv.get_json()
    task_id = task['id']

    rv = client.post(f'/comments/task/{task_id}', json={'body': 'to be edited', 'author': 'Bob'})
    comment = rv.get_json()
    comment_id = comment['id']

    rv = client.put(f'/comments/{comment_id}', json={'body': 'edited body'})
    assert rv.status_code == 200
    updated = rv.get_json()
    assert updated['body'] == 'edited body'

    rv = client.delete(f'/comments/{comment_id}')
    assert rv.status_code == 200
    rv = client.get(f'/comments/{comment_id}')
    assert rv.status_code == 404
