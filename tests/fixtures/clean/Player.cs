public class Player : MonoBehaviour {
    void Awake() { body = GetComponent<Rigidbody>(); }
    void Update() {
        if (Input.GetKeyDown(KeyCode.Space)) jumpQueued = true;
        yaw += Input.GetAxis("Mouse X") * sensitivity;
    }
    void FixedUpdate() { if (jumpQueued) { jumpQueued = false; Jump(); } }
}
