#include <node_api.h>
#include <vector>

// Callback function to retrieve a JavaScript string in UTF-16 format
napi_value GetString(napi_env env, napi_callback_info info) {
    // Get the function arguments
    size_t argc = 1;
    napi_value args[1];

    napi_get_cb_info(env, info, &argc, args, nullptr, nullptr);

    // Get the UTF-16 string length
    size_t length;
    napi_get_value_string_utf16(env, args[0], nullptr, 0, &length);

    // Allocate a buffer for the UTF-16 string
    std::vector<char16_t> buffer(length + 1);

    // Copy the JavaScript string into the buffer
    napi_get_value_string_utf16(
        env, args[0], buffer.data(), buffer.size(), &length
    );

    // Create a JavaScript number with the string length
    napi_value result;
    napi_create_uint32(env, length, &result);

    // Return the string length
    return result;
}