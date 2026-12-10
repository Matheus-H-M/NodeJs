// Function to get the length of a JavaScript array
napi_value GetLength(napi_env env, napi_callback_info info) {
    // Set the expected number of arguments
    size_t argc = 1;
    napi_value args[1];

    // Store the array length
    uint32_t length;

    // Get the function arguments
    napi_get_cb_info(env, info, &argc, args, NULL, NULL);

    // Get the array length
    napi_get_array_length(env, args[0], &length);

    // Create a JavaScript number from the length
    napi_value result;
    napi_create_uint32(env, length, &result);

    // Return the array length
    return result;
}