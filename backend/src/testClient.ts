import http from 'node:http';

interface TestResult {
    name: string;
    success: boolean;
    statusCode?: number;
    body?: any;
    error?: string;
}

class HttpClient {
    private baseUrl: string;

    constructor(port: number = 8732, host: string = 'localhost') {
        this.baseUrl = `http://${host}:${port}`;
    }

    private makeRequest(
        method: string,
        path: string,
        headers: Record<string, string>,
        body?: any
    ): Promise<{ statusCode: number; body: any }> {
        return new Promise((resolve, reject) => {
            const url = new URL(path, this.baseUrl);
            
            const options = {
                hostname: url.hostname,
                port: url.port,
                path: url.pathname,
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    ...headers
                }
            };

            const req = http.request(options, (res) => {
                let data = '';
                
                res.on('data', (chunk) => {
                    data += chunk;
                });

                res.on('end', () => {
                    try {
                        const parsedBody = data ? JSON.parse(data) : null;
                        resolve({
                            statusCode: res.statusCode || 0,
                            body: parsedBody
                        });
                    } catch (e) {
                        resolve({
                            statusCode: res.statusCode || 0,
                            body: data
                        });
                    }
                });
            });

            req.on('error', (error) => {
                reject(error);
            });

            if (body) {
                req.write(JSON.stringify(body));
            }

            req.end();
        });
    }

    async testCreateUser(): Promise<TestResult> {
        try {
            const result = await this.makeRequest('POST', '/', {
                'X-Command-Name': 'Create-User'
            }, {
                'X-Username': "VictorSecret777",
                'X-User-Id': "7777777",
                'X-Contacts-Vk': "@secret777",
                'X-Contacts-Tg': '@victor_bokov',
                'X-Password': "7777777777"
            });

            return {
                name: 'CreateUser',
                success: true, 
                statusCode: result.statusCode,
                body: result.body
            };
        } catch (error) {
            return {
                name: 'CreateUser',
                success: false,
                error: String(error)
            };
        }
    }

    async testCreateUserAutoId(): Promise<TestResult> {
        try {
            const result = await this.makeRequest('POST', '/', {
                'X-Command-Name': 'Create-User-With-Auto-Id'
            }, {
                'X-Username': "VictoriaSecret",
                'X-Contacts-Vk': "@secret",
                'X-Contacts-Tg': '@victoria_bokov',
                'X-Password': "7777777777"
            });

            return {
                name: 'CreateUser',
                success: true, 
                statusCode: result.statusCode,
                body: result.body
            };
        } catch (error) {
            return {
                name: 'CreateUser',
                success: false,
                error: String(error)
            };
        }
    }

    async testFindUserByUsername(): Promise<TestResult> {
        try {
            const result = await this.makeRequest(
                'GET', '/',
                {
                    'X-Command-Name': 'Find-User-By-Username',
                    'X-Username': "VictorSecret777"
                }, null);
            return {
                name: 'Find-User-By-Username',
                success: true, 
                statusCode: result.statusCode,
                body: result.body
            };
        } catch (error) {
            return {
                name: 'Find-User-By-Username',
                success: false,
                error: String(error)
            };
        }
    }

    async testDeleteUser(): Promise<TestResult> {
        try {
            const result = await this.makeRequest(
                'DELETE', '/',
                {
                    'X-Command-Name': 'Delete-User',
                    'X-User-Id': "7777777"
                }, null);
            return {
                name: 'Delete-User',
                success: true, 
                statusCode: result.statusCode,
                body: result.body
            };
        } catch (error) {
            return {
                name: 'Delete-User',
                success: false,
                error: String(error)
            };
        }
    }

    async testFindUserById(): Promise<TestResult> {
        try {
            const result = await this.makeRequest(
                'GET', '/',
                {
                    'X-Command-Name': 'Find-User-By-Id',
                    'X-User-Id': "7777777"
                }, null);
            return {
                name: 'Find-User-By-Id',
                success: true, 
                statusCode: result.statusCode,
                body: result.body
            };
        } catch (error) {
            return {
                name: 'Find-User-By-Id',
                success: false,
                error: String(error)
            };
        }
    }

    async testCreateAd(): Promise<TestResult> {
        try {
            const result = await this.makeRequest(
                'POST', '/',
                {
                    'X-Command-Name': 'Create-Ad',
                }, {
                    'X-Ad-Id': "2",
                    'X-Owner-Id': '7777777',
                    'X-Title': 'Advertisement',
                    'X-Price': '1000',
                    'X-Description': "Good ad, buy it faster",
                    'X-Images-Urls': ['url/1.svg', 'url/2.svg']
                });
            return {
                name: 'Create-Ad',
                success: true, 
                statusCode: result.statusCode,
                body: result.body
            };
        } catch (error) {
            return {
                name: 'Create-Ad',
                success: false,
                error: String(error)
            };
        }
    }

    async testFindAdById(): Promise<TestResult> {
        try {
            const result = await this.makeRequest(
                'GET', '/',
                {
                    'X-Command-Name': 'Find-Ad-By-Id',
                    'X-Ad-Id': "2"
                }, null);
            return {
                name: 'Find-Ad-By-Id',
                success: true, 
                statusCode: result.statusCode,
                body: result.body
            };
        } catch (error) {
            return {
                name: 'Find-Ad-By-Id',
                success: false,
                error: String(error)
            };
        }
    }

    async testDeleteAd(): Promise<TestResult> {
        try {
            const result = await this.makeRequest(
                'DELETE', '/',
                {
                    'X-Command-Name': 'Delete-Ad',
                    'X-Ad-Id': "2"
                }, null);
            return {
                name: 'Delete-Ad',
                success: true, 
                statusCode: result.statusCode,
                body: result.body
            };
        } catch (error) {
            return {
                name: 'Delete-Ad',
                success: false,
                error: String(error)
            };
        }
    }

    async runAllTests(): Promise<void> {
        console.log('\n=== Starting API Tests ===\n');
        
        const tests = [
            //this.testCreateUser.bind(this),
            //this.testCreateUserWithAutoId.bind(this),
            //this.testDeleteUser.bind(this),
            //this.testFindUserById.bind(this),
            //this.testFindUserByUsername.bind(this),
            //this.testCreateAd.bind(this),
            this.testFindAdById.bind(this),
            //this.testDeleteAd.bind(this),
        ];

        const results: TestResult[] = [];

        for (const test of tests) {
            const result = await test();
            results.push(result);
            
            console.log(`${result.name}`);
            if (!result.success && result.error) {
                console.log(`   Error: ${result.error}`);
            } else if (result.statusCode) {
                console.log(`   Status: ${result.statusCode}`);
            }
            if (result.body) {
                console.log(`   Body: ${JSON.stringify(result.body, null, 2)}`);
            }
            console.log('');
        }
    }
}

// Запуск тестов
async function main() {
    const client = new HttpClient(8732, 'localhost');
    
    // Даем серверу время на запуск (если нужно)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    try {
        await client.runAllTests();
    } catch (error) {
        console.error('Test runner error:', error);
        process.exit(1);
    }
}

main();