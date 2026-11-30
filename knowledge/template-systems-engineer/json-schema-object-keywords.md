# JSON Schema object keywords: closing schemas and required fields

- Source: JSON Schema reference: object — https://json-schema.org/understanding-json-schema/reference/object (accessed 2026-11-30)
- Publisher: JSON Schema project (json-schema.org, Understanding JSON Schema)
- Licence: proprietary (publisher's terms: footer reads "All rights reserved") · Copy in repo: link only

Why this matters for template-systems-engineer: a content schema a small model fills is mostly objects. These keywords decide whether unknown keys are dropped or rejected and how required fields and nulls behave.

## Key facts
- In JSON Schema, object keys are always strings, and each key-value pair is called a property; arrays and plain strings fail a schema of type object.
- The properties keyword maps each property name to the schema that validates that property's value; properties not listed are ignored by this keyword.
- By default in JSON Schema, missing properties, an empty object and extra properties are all valid; a schema must say otherwise to forbid them.
- The patternProperties keyword maps regular expressions to schemas; the patterns are not anchored, so wrap them in ^ and $ to match whole property names.
- additionalProperties applies to every property not matched by properties or patternProperties; additional properties are allowed by default.
- additionalProperties: false forbids any property not declared, while additionalProperties set to a schema makes every extra property's value validate against that schema.
- additionalProperties only sees properties declared in the same subschema, so combining schemas with allOf can make inherited properties count as additional and fail validation.
- unevaluatedProperties, new in draft 2019-09, works like additionalProperties but also recognises properties declared in subschemas such as allOf or if/then branches.
- The required keyword takes an array of unique strings; an object missing any listed property is invalid.
- In JSON Schema, null is not the same as a missing property: a property set to null fails a type string check, even though leaving the property out might be valid.
- propertyNames, new in draft 6, validates the property names themselves regardless of their values, for example with a pattern.
- minProperties and maxProperties limit how many properties an object may have, and both must be non-negative integers.

## How to apply it here
- Close every block object with additionalProperties: false in the schema sent to the model, so grammar-constrained decoding cannot invent keys.
- In the tolerant repair step, drop unknown keys and fill missing ones with defaults instead of rejecting the whole page.
- Prefer a small required list: only fields the renderer cannot default, so a weak model's partial answer still renders.
