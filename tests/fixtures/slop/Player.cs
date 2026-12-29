public class Player : MonoBehaviour {
    void Update() {
        var body = GetComponent<Rigidbody>();
        yaw += Input.GetAxis("Mouse X") * sensitivity * Time.deltaTime;
    }
    void FixedUpdate() {
        if (Input.GetKeyDown(KeyCode.Space)) Jump();
    }
}
