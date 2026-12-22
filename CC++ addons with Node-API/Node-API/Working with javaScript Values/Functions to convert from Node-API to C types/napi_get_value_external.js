#include <node_api.h>

// Define a structure to store data
struct Data {
    int valueOrDefault;
};

// Function to retrieve data from an External value
napi_value retrieve(napi_env env, napi_callback_info info) {
    size_t argc = 1;
    napi_value args[1];
    void* result;

    // Get JavaScript function arguments
    napi_get_cb_info(env, info, &argc, args, NULL, NULL);

    // Retrieve the original pointer from the External value
    napi_status status = napi_get_value_external(
        env, args[0], &result
    );

    // Check if the operation was successful
    if (status != napi_ok)
        return NULL;

    // Cast the pointer back to the original structure
    Data* data = (Data*)result;

    // Create a JavaScript integer from the stored value
    napi_value returnValue;
    napi_create_int32(env, data->valueOrDefault, &returnValue);

    // Return the value to JavaScript
    return returnValue;
}