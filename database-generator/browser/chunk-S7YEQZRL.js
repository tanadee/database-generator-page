import"./chunk-DGAILPFQ.js";var t=`import { HttpClient } from "@angular/common/http";\r
import { Injectable } from "@angular/core";\r
import { Observable } from "rxjs";\r
import { {{CamelCase $.Table.Name}}Filter, {{CamelCase $.Table.Name}} } from "./{{kebabCase $.Table.Name}}.model";\r
import { environment } from "src/environments/environment";\r
\r
@Injectable({\r
	providedIn: 'root'\r
})\r
export class {{CamelCase $.Table.Name}}Service {\r
\r
	private readonly env = environment.api.egp_4.bmas05;\r
	private readonly baseUrl = \`\${this.env}/pb/standard-code/code-09\`;\r
\r
	readonly unitAutocompleteUrl = \`\${this.env}/pb/standard-code/unit/autocomplete\`;\r
\r
	constructor(private http: HttpClient) {}\r
\r
	getList(filters?: Partial<{{CamelCase $.Table.Name}}Filter>): Observable<{{CamelCase $.Table.Name}}[]> {\r
		return this.http.post<{{CamelCase $.Table.Name}}[]>(\`\${this.baseUrl}/list\`, filters ?? {});\r
	}\r
\r
	create(payload: Partial<{{CamelCase $.Table.Name}}>): Observable<{{CamelCase $.Table.Name}}> {\r
		return this.http.post<{{CamelCase $.Table.Name}}>(this.baseUrl, payload);\r
	}\r
\r
	update(id: number, payload: Partial<{{CamelCase $.Table.Name}}>): Observable<{{CamelCase $.Table.Name}}> {\r
		return this.http.post<{{CamelCase $.Table.Name}}>(\`\${this.baseUrl}/\${id}/update\`, payload);\r
	}\r
\r
	updateStatus(id: number, payload: Partial<{{CamelCase $.Table.Name}}>): Observable<{{CamelCase $.Table.Name}}> {\r
		return this.http.post<{{CamelCase $.Table.Name}}>(\`\${this.baseUrl}/\${id}/status\`, payload);\r
	}\r
\r
	delete(id: number): Observable<{{CamelCase $.Table.Name}}> {\r
		return this.http.post<{{CamelCase $.Table.Name}}>(\`\${this.baseUrl}/\${id}/delete\`, {});\r
	}\r
}`;export{t as default};
