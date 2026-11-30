# Formatting code, commands and file names in prose (Google style)

- Source: Code in text | Google developer documentation style guide — https://developers.google.com/style/code-in-text (accessed 2026-11-30)
- Publisher: Google (Google for Developers)
- Licence: CC-BY-4.0 · Copy in repo: link only

Why this matters for technical-writer: READMEs and setup guides mix sentences with file names, commands, settings and values. Google's code-in-text rules say exactly what goes in code font, what stays in plain text, and how to write about code without confusing beginners.

## Key facts
- Google style uses code font in ordinary sentences to show text that is entered verbatim, mark where that text starts and ends, and separate a code entity from the surrounding words.
- Google style marks code font with the `code` element in HTML and with backticks in Markdown.
- Google style puts these in code font: file names, file extensions and paths, folders, command-line utility names, environment variable names, package names, port numbers and text the reader types.
- Google style also puts these in code font: attribute names and values, class, method and function names, data types, database row and column names, HTTP verbs, language keywords, enum names and placeholder variables.
- Google style says not to put quotation marks around code unless the quotation marks are part of the code.
- Google style keeps domain names, product, service and organisation names, and URLs the reader should open in a browser in ordinary font, unless they are used as computer input or output.
- Google style says a URL is usually best formatted as a link with descriptive link text rather than shown as a bare address.
- Google style says a UI element that also meets the code-font rules, such as a server name shown in a list, gets both bold and code font.
- Google style formats a Boolean value such as true or false in code font when it refers to the data value, but in plain text when it describes a condition evaluating as true or false.
- Google style uses code font for a command such as gcc or curl and ordinary font for the project or product with a similar name.
- Google style formats an email address in code font when it is input or output, and as a plain hyperlink when it is a way to contact someone.
- Google style calls an HTTP code a status code (not a response or error code), with number and name in code font, and writes ranges as 2xx in code font.
- Google style says not to use code elements as English verbs or nouns, or to inflect them; add a noun after the element, for example "send a POST request" rather than using POST as a verb.
- Google style says to omit the class name when mentioning a method in text, unless including it prevents ambiguity.

## How to apply it here
- In a README, put every file name, folder, command and script name in backticks, for example the build script or the main config file.
- Write "Open the config file" plus the file name in code font, rather than turning the file name into a noun on its own.
- Show browser links as descriptive link text, and keep only typed URLs (in commands or config) in code font.
