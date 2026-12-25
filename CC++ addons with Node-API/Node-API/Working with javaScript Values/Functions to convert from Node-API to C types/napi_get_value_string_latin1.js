#include <node_api.h>
#include <stdio.h>

// Callback function that retrieves a JavaScript string
napi_value GetString(napi_env env, napi_callback_info info) {
    napi_value args[1];
    size_t argc = 1;

    // Get the function arguments
    napi_get_cb_info(env, info, &argc, args, NULL, NULL);

    // Create a buffer to store the Latin-1 string
    char buffer[256];
    size_t result;

    // Convert the JavaScript string to Latin-1
    napi_get_value_string_latin1(
        env, args[0], buffer, sizeof(buffer), &result
    );

    // Print the converted string and its byte length
    printf("String: %s\n", buffer);
    printf("Bytes: %zu\n", result);

    return NULL;
}

// Initialize the Node.js addon
NAPI_MODULE_INIT() {
    napi_value fn;

    // Create the JavaScript function
    napi_create_function(env, "getString", NAPI_AUTO_LENGTH, GetString, NULL, &fn);

    // Export the function
    napi_set_named_property(env, exports, "getString", fn);

    return exports;
}