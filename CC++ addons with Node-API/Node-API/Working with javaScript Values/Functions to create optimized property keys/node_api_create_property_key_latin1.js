
#include <node_api.h>

// Initialize the module
napi_value Init(napi_env env, napi_value exports) {
    napi_value key, obj, value;

    // Define the property key
    const char str[] = "name";

    // Create an optimized Latin-1 property key
    node_api_create_property_key_latin1(
        env, str, NAPI_AUTO_LENGTH, &key
    );

    // Create a JavaScript object
    napi_create_object(env, &obj);

    // Create a string value
    napi_create_string_utf8(env, "John", NAPI_AUTO_LENGTH, &value);

    // Set the object property
    napi_set_property(env, obj, key, value);

    // Return the object
    return obj;
}

// Register the Node.js module
NAPI_MODULE(NODE_GYP_MODULE_NAME, Init)
