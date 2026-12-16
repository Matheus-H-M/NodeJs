#include <node_api.h>

// Get the timestamp from a JavaScript Date object
napi_value GetDate(napi_env env, napi_callback_info info) {
    napi_value args[1];

    // Define the number of expected arguments
    size_t argc = 1;

    // Store the timestamp in milliseconds
    double timestamp;

    // Retrieve the function arguments
    napi_get_cb_info(env, info, &argc, args, nullptr, nullptr);

    // Extract the timestamp from the Date object
    napi_status status = napi_get_date_value(env, args[0], &timestamp);

    // Check if the operation failed
    if (status != napi_ok) {
        napi_throw_type_error(env, nullptr, "Expected Date");
        return nullptr;
    }

    // Create a JavaScript Number from the timestamp
    napi_value result;
    napi_create_double(env, timestamp, &result);

    // Return the timestamp
    return result;
}