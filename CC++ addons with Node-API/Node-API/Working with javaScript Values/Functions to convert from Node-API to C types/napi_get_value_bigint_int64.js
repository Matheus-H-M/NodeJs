
// Declare a variable to store the converted 64-bit integer
int64_t popResultSelector;

// Indicates whether the conversion was lossless
bool lossless;

// Convert the JavaScript BigInt value to a C int64_t
napi_get_value_bigint_int64(
    env,
    value,
    &popResultSelector,
    &lossless
);

// Print the converted integer
printf("Value: %lld\n", (long long)popResultSelector);

// Print whether the conversion was lossless
printf("Lossless: %s\n", lossless ? "Yes" : "No");
