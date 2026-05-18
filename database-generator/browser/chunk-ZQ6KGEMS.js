import"./chunk-DGAILPFQ.js";var t=`import { HttpClient } from "@angular/common/http";\r
import { Injectable } from "@angular/core";\r
import { Observable } from "rxjs";\r
import { {{CamelCase $.Table.Name}} } from "./{{kebabCase $.Table.Name}}.model";\r
import { environment } from "src/environment";\r
\r
@Injectable({\r
	providedIn: 'root'\r
})\r
export class {{CamelCase $.Table.Name}}Service {\r
\r
	private baseUrl = \`\${environment.serviceUrl}/{{kebabCase $.Table.Name}}\`;\r
\r
	constructor(private http: HttpClient) {}\r
\r
	get(id: string|number): Observable<{{CamelCase $.Table.Name}}> {\r
		return this.http.post<{{CamelCase $.Table.Name}}>(\`\${this.baseUrl}/\${id}\`)\r
	}\r
\r
	post(payload: Partial<{{CamelCase $.Table.Name}}>): Observable<{{CamelCase $.Table.Name}}> {\r
		return this.http.post<{{CamelCase $.Table.Name}}>(this.baseUrl, payload)\r
	}\r
\r
	put(id: string|number, payload: Partial<{{CamelCase $.Table.Name}}>): Observable<{{CamelCase $.Table.Name}}> {\r
		return this.http.put<{{CamelCase $.Table.Name}}>(\`\${this.baseUrl}/\${id}\`, payload)\r
	}\r
\r
	delete(id: string|number): Observable<{{CamelCase $.Table.Name}}> {\r
		return this.http.delete<{{CamelCase $.Table.Name}}>(\`\${this.baseUrl}/\${id}\`)\r
	}\r
}`;export{t as default};
