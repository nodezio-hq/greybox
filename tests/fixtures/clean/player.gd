extends CharacterBody2D

func _physics_process(delta):
	velocity.y += GRAVITY * delta
	velocity.x = move_toward(velocity.x, direction * SPEED, ACCEL * delta)
	move_and_slide()
