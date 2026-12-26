#include <node_api.h>
#include <stdlib.h>

// Function that retrieves a JavaScript string as UTF-8
napi_value GetString(napi_env env, napi_callback_info info) {
    // Prepare argument storage
    napi_value args[1];
    size_t argc = 1;

    // Get the JavaScript function arguments
    napi_get_cb_info(env, info, &argc, args, NULL, NULL);

    // Get the string length in bytes
    size_t length;
    napi_get_value_string_utf8(env, args[0], NULL, 0, &length);

    // Allocate memory for the string and null terminator
    char* buffer = (char*)malloc(length + 1);

    // Copy the JavaScript string into the UTF-8 buffer
    size_t copied;
    napi_get_value_string_utf8(
        env, args[0], buffer, length + 1, &copied
    );

    // Create a new JavaScript string from the UTF-8 buffer
    napi_value result;
    napi_create_string_utf8(env, buffer, copied, &result);

    // Release allocated memory
    free(buffer);

    // Return the resulting JavaScript string
    return result;
}