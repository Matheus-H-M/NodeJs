
#include <node_api.h>
#include <cstdlib>
#include <cstring>

// Callback called when the JavaScript string is garbage collected
void finalize(napi_env env, void* data, void* hint) {
    free(data);
}

// Creates an external Latin-1 JavaScript string
napi_value CreateString(napi_env env, napi_callback_info info) {
    napi_value result;
    bool copied;

    // Allocate memory for the string
    char* str = strdup("Hello Node.js!");

    // Create an external Latin-1 string
    napi_status status = node_api_create_external_string_latin1(
        env,
        str,
        strlen(str),
        finalize,
        nullptr,
        &result,
        &copied
    );

    // Check whether the operation succeeded
    if (status != napi_ok) {
        free(str);
        return nullptr;
    }

    // Return the JavaScript string
    return result;
}

// Initialize the Node.js native addon
NAPI_MODULE_INIT() {
    napi_value fn;

    // Create the JavaScript function
    napi_create_function(
        env,
        "createString",
        NAPI_AUTO_LENGTH,
        CreateString,
        nullptr,
        &fn
    );

    // Export the function
    napi_set_named_property(env, exports, "createString", fn);

    return exports;
}
