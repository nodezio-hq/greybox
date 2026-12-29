extends CharacterBody2D

func _physics_process(delta):
	velocity = direction * SPEED * delta
	move_and_slide()
