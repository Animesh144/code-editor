const languageCodeMap = {
    cpp: 54,
    java: 62,        
    javascript: 63,  
    python: 71       
}
async function getSubmission(tokenId) {
    const url = `https://judge0-ce.p.rapidapi.com/submissions/${tokenId}?base64_encoded=true&fields=*`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '5ad4b1cafcmsh5c7a2bdb707cb7dp17b5a9jsn7ab7f27374fd',
            'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
            'Content-Type': 'application/json'
        }
    };

    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error(`Judge0 status fetch failed: ${response.status}`);
    }
    return response.json();
}
export async function makeSubmission({code, language, callback, stdin}) {
    const url = 'https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=true&wait=false&fields=*';
    const httpOptions = {
        method: 'POST',
        headers: {
            'x-rapidapi-key': '5ad4b1cafcmsh5c7a2bdb707cb7dp17b5a9jsn7ab7f27374fd',
            'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            language_id: languageCodeMap[language],
            source_code: btoa(code),
            stdin: btoa(stdin)
        })
    };

    try {
        callback({
            apiStatus: 'Loading'
        })
        const response = await fetch(url, httpOptions);
        const result = await response.json();
        const tokenId = result.token;
        let statusCode = 1;
        let apiSubmissionResult;
        const maxPollAttempts = 25;
        let pollAttempt = 0;

        while((statusCode === 1 || statusCode === 2) && pollAttempt < maxPollAttempts) {
            pollAttempt += 1;
            await new Promise((resolve) => setTimeout(resolve, 500));
            apiSubmissionResult = await getSubmission(tokenId);
            statusCode = apiSubmissionResult.status?.id;
        }

        if (!apiSubmissionResult) {
            throw new Error('No submission result returned from Judge0');
        }

        if (statusCode === 1 || statusCode === 2) {
            throw new Error('Judge0 submission timed out');
        }

        callback({
            apiStatus: 'Success',
            data: apiSubmissionResult
        });


    } catch (error) {
        callback({
            apiStatus: 'Error',
            message: JSON.stringify(error)
        })
    }
}