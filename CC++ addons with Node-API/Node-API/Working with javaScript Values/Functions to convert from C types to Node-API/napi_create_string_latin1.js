
#include <node_api.h>

// Function that creates a JavaScript string
napi_value CreateString(napi_env env, napi_callback_info info) {

    // Declare the result variable
    napi_value result;

    // Define a Latin-1 encoded string
    const char text[] = "Ola, Mundo!";

    // Create a JavaScript string from Latin-1
    napi_create_string_latin1(
        env,
        text,
        NAPI_AUTO_LENGTH,
        &result
    );

    // Return the created string
    return result;
}
