
#include <node_api.h> // Include the Node.js Native API header.

// Function that creates and returns a JavaScript string.
napi_value CreateString(napi_env env, napi_callback_info info) {

    // Variable that will store the resulting JavaScript string.
    napi_value result;

    // Define a UTF-16 encoded string.
    const char16_t text[] = u"Hello Node.js!";

    // Create a JavaScript string from the UTF-16 text.
    napi_create_string_utf16(
        env,             // Current Node.js environment.
        text,            // UTF-16 character buffer.
        NAPI_AUTO_LENGTH,// Automatically detect string length.
        &result          // Store the created JavaScript string.
    );

    // Return the created JavaScript string.
    return result;
}
