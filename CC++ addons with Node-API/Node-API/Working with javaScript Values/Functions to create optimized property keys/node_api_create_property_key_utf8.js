
#include <node_api.h>

// Creates a JavaScript object
napi_value CreateObject(napi_env env, napi_callback_info info) {
    napi_value obj, key, value;

    // Create an empty JavaScript object
    napi_create_object(env, &obj);

    // Create an optimized UTF-8 property key
    node_api_create_property_key_utf8(
        env, "name", NAPI_AUTO_LENGTH, &key
    );

    // Create a JavaScript string value
    napi_create_string_utf8(
        env, "John", NAPI_AUTO_LENGTH, &value
    );

    // Set the property inside the object
    napi_set_property(env, obj, key, value);

    // Return the created object
    return obj;
}

// Initialize the Node.js native module
NAPI_MODULE_INIT() {
    napi_value fn;

    // Create the exported JavaScript function
    napi_create_function(
        env, "createObject", NAPI_AUTO_LENGTH,
        CreateObject, NULL, &fn
    );

    // Export the function
    napi_set_named_property(env, exports, "createObject", fn);

    return exports;
}
