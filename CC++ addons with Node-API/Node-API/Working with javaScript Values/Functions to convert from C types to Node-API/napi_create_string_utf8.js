#include <node_api.h>

// Creates a JavaScript string from a UTF-8 encoded C string.
napi_value CreateString(napi_env env, napi_callback_info info) {
    // Stores the resulting JavaScript string.
    napi_value result;

    // Creates a UTF-8 JavaScript string.
    napi_create_string_utf8(
        env,
        "Hello, Node.js!",
        NAPI_AUTO_LENGTH,
        &result
    );

    // Returns the created JavaScript string.
    return result;
}