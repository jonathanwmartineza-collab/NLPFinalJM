# The JSON standard (RFC 8259) and what it means for model output

- Source: RFC 8259: The JavaScript Object Notation (JSON) Data Interchange Format — https://rfc-editor.org/rfc/rfc8259 (accessed 2026-11-30)
- Publisher: IETF (RFC Editor), Internet Standard STD 90, December 2017
- Licence: proprietary (publisher's terms: IETF Trust Legal Provisions under BCP 78; code components Simplified BSD) · Copy in repo: link only

Why this matters for template-systems-engineer: the model's whole job is to emit one JSON object. Knowing exactly what valid JSON is tells the repair step what to fix and what to reject.

## Key facts
- RFC 8259 is the Internet Standard STD 90 for JSON, published in December 2017, and it replaces RFC 7159.
- Under RFC 8259 a JSON text is any serialized value; the top level no longer has to be an object or array.
- A JSON value is an object, array, number or string, or one of the three literal names true, false and null, which must be lowercase.
- JSON has six structural characters: square brackets, curly braces, colon and comma; whitespace around them may be space, tab, line feed or carriage return only.
- JSON object names are strings and SHOULD be unique; with duplicate names behaviour is unpredictable, and parsers may keep the last value, reject the object or keep all pairs.
- JSON numbers are base 10 with an optional minus sign, fraction and exponent; leading zeros are not allowed, and NaN and Infinity are not permitted.
- For interoperability, JSON integers should stay within the range from -(2^53)+1 to (2^53)-1, which IEEE 754 binary64 numbers represent exactly.
- In JSON strings the quotation mark, the backslash and control characters U+0000 to U+001F must be escaped; any character may also be written as a backslash-u escape with four hex digits.
- JSON exchanged between systems outside a closed ecosystem MUST be encoded in UTF-8, and a byte order mark must not be added.
- JSON parsers must accept every text that follows the grammar, may accept non-JSON extensions, and may limit text size, nesting depth, number range and string length.
- JSON generators must produce text that strictly follows the grammar.
- The JSON media type is application/json with the file extension .json, and it defines no charset parameter.
- RFC 8259 calls parsing JSON with JavaScript eval() an unacceptable security risk, because the text could contain executable code.
- The characters U+2028 and U+2029 are legal in JSON strings but were not legal in older JavaScript, so eval() does not parse every JSON text.

## How to apply it here
- Parse model output with JSON.parse only, never eval, and treat a parse failure as a signal for the repair step, not a crash.
- A repair step may strip code fences or chat around the first object, but trailing commas, single quotes, NaN and comments are not JSON and must be fixed or rejected.
- Cap length and nesting depth before parsing so a runaway answer cannot stall the page.
