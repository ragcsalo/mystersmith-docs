# WEB API - sending data
 
!!! note "Requires the API Access add-on"
    The MysterSmith API needs the [API Access](../purchase-add-ons/api-access.md) add-on. You find your **MysterSmith API key** and **MysterSmith API URL** in **Settings → MYSTERSMITH API** (and in your account details).

With the WEB API, any app, website, Shortcut or script can send a text to your MysterSmith account **over the internet**. The text is saved in your TextBuffer on the server, and the app picks it up from there (see [Receiving the text in the app](#receiving-the-text-in-the-app)).

!!! tip "Is the other app on the same phone?"
    Then the [HTTP Socket](http-socket.md) is the better choice: it is instant, works offline, needs no API key, and it can trigger actions too.

---

## Sending a text to the TextBuffer

The simplest way is a GET call: just open a URL. To identify your account, you must use your MysterSmith API key, which you will find in your account details in the app.

**Short URL:** `https://bsmagic.app/api/push/{APIKEY}/{TEXT}`  
**Long URL:** `https://bsmagic.app/api/textbuffer_json.php?action=push&token={APIKEY}&value={TEXT}`

{APIKEY} = your MysterSmith API key  
{TEXT} = the text you want to send (URL-encoded)

**Example (short):** `https://bsmagic.app/api/push/ABC123DE/Hello%20World`  
**Example (long):** `https://bsmagic.app/api/textbuffer_json.php?action=push&token=ABC123DE&value=Hello%20World`

**JSON response format:** `{"saved":1,"type":"API","text":"Hello World","words":"Hello World","number":-1}`

The field names explained:

"*saved*": 1 = the text was saved, 0 = it was not  
"*type*": the type of the text ("API", if you don't set another one)  
"*text*": the text you sent  
"*words*" and "*number*": if the text is just a number (up to 999999), "number" contains it and "words" is empty. Otherwise "number" is -1.

!!! warning "Special characters in the short URL"
    The text in the short URL can't contain an encoded slash (`%2F`) - the server answers with a 404 error. If your text may contain any character, use the long URL or a POST request.

---

## Sending a text with a POST request

You can also send the text in the body of a POST request, as **JSON** or as **form data**. The text goes into the "**value**" field:

**URL:** `https://bsmagic.app/api/push/{APIKEY}`

{APIKEY} = your MysterSmith API key

**JSON body** (with the header `Content-Type: application/json`): `{"value":"Hello World"}`  
**Form data body:** `value=Hello%20World`

The response is the same as above. In JSON you don't have to encode the text, so this is the safest way to send long texts, accented letters and special characters.

`https://bsmagic.app/api/post/{APIKEY}` is the same address with another name, use whichever you prefer.

---

## Sending a text of a specific type

Every text in the TextBuffer has a type. If you set your own type, you can later read only those texts back (see [Filtering results by type](web-api-get.md#filtering-results-by-type)).

**Short URL:** `https://bsmagic.app/api/push-{TYPE}/{APIKEY}/{TEXT}`  
**Long URL:** `https://bsmagic.app/api/textbuffer_json.php?action=push&type={TYPE}&token={APIKEY}&value={TEXT}`  
**POST URL:** `https://bsmagic.app/api/push-{TYPE}/{APIKEY}`

{TYPE} = the type of the text: one of the [available types](https://docs.google.com/document/d/1AKw3PXOAMZCdcvG9c7c22bAGp3nLNzwAsSzkKYgUpsA/edit?usp=sharing){:target="_blank"}, or your own (in the short URL only letters, numbers, `-` and `_`)  
{APIKEY} = your MysterSmith API key  
{TEXT} = the text you want to send (URL-encoded)

**Example 1:** `https://bsmagic.app/api/push-city/ABC123DE/Paris`  
This saves the text "Paris" with the type "city". You can read it back with `https://bsmagic.app/api/get-city/ABC123DE`

**Example 2:** POST to `https://bsmagic.app/api/push/ABC123DE` with the JSON body `{"value":"Paris","type":"city"}`  
In a POST request the type can also be in the body. If it is in the URL as well, the one in the URL is used.

**JSON response format:** `{"saved":1,"type":"city","text":"Paris","words":"Paris","number":-1}`

---

## Receiving the text in the app

The WEB API saves the text on the server. There are two ways to get it into the app:

* **During the performance: WEB-polling.** Go to **Settings → Input methods → WEB-POLLING → WEB data sources → Configure**, and switch on **MysterSmith API** (*Custom types*: leave it empty to get every text, or enter the types you need, separated by commas - this filter works in the app versions after v2.4.51). While [WEB-polling](../user-guide/web-polling-and-send-to-api.md#web-polling) is running, every new text arrives in the Text Buffer, and on your PeekSmith.
* **By hand:** **Sync contents from server** in the [Text Buffer settings](../user-guide/text-buffer.md) downloads the saved texts. This replaces the current contents of the buffer in the app.

!!! note "Start WEB-polling first"
    The text that is already on the server when WEB-polling starts is only remembered, not shown. Start WEB-polling **before** the other app sends its text. If the same text is sent twice in a row, the second one does not count as a new text.

---

## Examples

**JavaScript** (it also works from a web page, the API accepts calls from any website):

```js
const answer = await fetch("https://bsmagic.app/api/push/ABC123DE", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ value: "Hello World", type: "city" })
});
const result = await answer.json();
console.log(result.saved);   // 1 = saved
```

**curl:**

```bash
curl -X POST "https://bsmagic.app/api/push/ABC123DE" \
  -H "Content-Type: application/json" \
  -d '{"value":"Hello World"}'
```

**iPhone Shortcuts:** add the action *Get Contents of URL*, enter `https://bsmagic.app/api/push/{APIKEY}`, set the Method to **POST**, the Request Body to **JSON**, and add a Text field with the key `value`.

!!! warning "Keep your API key private"
    Anybody who knows your API key can read your TextBuffer and send texts to it. Don't put it into the source of a public web page.

---

## If something goes wrong

| Response | Meaning |
|---|---|
| `{"saved":1, ...}` | The text was saved. |
| `{"saved":0,"type":"error","message":"text is empty"}` | There was no text in the request: check that the field is called `value`, and that the JSON is valid. |
| `[]` | Nothing was saved: the API key is wrong, or the account doesn't have the API Access add-on. |
| 404 error page | Wrong address, or the text in the short URL contains an encoded slash (`%2F`). |

---

## Good to know

- **The server keeps the newest 9 texts.** When a new one comes in, the oldest one is deleted.
- **Only texts can be sent.** To send images or trigger actions from another app, use the [HTTP Socket](http-socket.md) or the [Custom URL scheme](custom-url-scheme.md).
- **Looking for the other direction?** If you'd like MysterSmith to send its texts **to another app or website** (e.g. Inject, Bridge or any URL), see [Send to API](../user-guide/web-polling-and-send-to-api.md#send-to-api). That one is free, no add-on needed.
- **Reading the texts back:** see [WEB API - reading data](web-api-get.md).
