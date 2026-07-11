export const cleanParams = (paramsObj) => {
	const searchParams = new URLSearchParams();

	Object.entries(paramsObj).forEach(([key, value]) => {
		if (value !== undefined && value !== null && value !== "") {
			if (Array.isArray(value)) {
				value.forEach((v) => searchParams.append(key, v));
			} else {
				searchParams.append(key, value);
			}
		}
	});

	return searchParams;
};

export const cleanSort = (sorts) => {
	if (!sorts || sorts.length === 0) return null;

	return sorts
		.map((s, index) => {
			if (index !== 0) {
				return `-${s}`;
			} else {
				return s;
			}
		})
		.join(",");
};
