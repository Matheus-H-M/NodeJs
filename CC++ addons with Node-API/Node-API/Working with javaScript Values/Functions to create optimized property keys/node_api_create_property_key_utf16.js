#include <node_api.h>

napi_value CreateKey(napi_env env, napi_callback_info info) {
    napi_value key, obj, value;

    // Define a UTF-16 string
    const char16_t str[] = u"nome";

    // Create an optimized JavaScript property key
    node_api_create_property_key_utf16(
        env, str, 4, &key
    );

    // Create a JavaScript object
    napi_create_object(env, &obj);

    // Create a JavaScript string value
    napi_create_string_utf8(env, "jOÃO", NAPI_AUTO_LENGTH, &value);

    // Set the object property using the UTF-16 key
    napi_set_property(env, obj, key, value);

    return obj;
}

// Initialize the Node.js native module
NAPI_MODULE_INIT() {
    napi_value fn;

    // Create the exported function
    napi_create_function(
        env, "createKey", NAPI_AUTO_LENGTH,
        CreateKey, nullptr, &fn
    );

    // Export the function
    napi_set_named_property(env, exports, "createKey", fn);

    return exports;
}