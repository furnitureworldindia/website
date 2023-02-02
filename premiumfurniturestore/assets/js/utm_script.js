const currentUrl = window.location.href;
const [baseUrl, queryString] = currentUrl.split("?");
const keyValuePairs = queryString.split("&");
const data = {};
for (let i = 0; i < keyValuePairs.length; i++) {
	const keyValue = keyValuePairs[i].split("=");
	const key = keyValue[0];
	const value = keyValue[1];
	data[key] = value;
}

for (const key in data) {
	const formField = document.getElementById(key);
	if (formField) {
		formField.value = data[key];
	}
}
