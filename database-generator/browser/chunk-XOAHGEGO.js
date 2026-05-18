import"./chunk-DGAILPFQ.js";var n=`{{- define "typescriptType"}}\r
	{{- if eq .Name "BIGINT"}}number\r
	{{- else if eq .Name "INTEGER"}}number\r
	{{- else if eq .Name "CHARACTER"}}string\r
	{{- else if eq .Name "VARCHAR"}}string\r
	{{- else if eq .Name "VARGRAPHIC"}}string\r
	{{- else if eq .Name "TIMESTAMP"}}string\r
	{{- else if eq .Name "BOOLEAN"}}boolean\r
	{{- else}}{{.Name}}\r
	{{- end}}\r
{{- end -}}\r
\r
export interface {{CamelCase $.Table.Name}} {\r
{{- range .Table.Columns}}\r
	{{- if .Reference}}\r
		{{- continue}}\r
	{{- end}}\r
	{{camelCase .Name}}: {{template "typescriptType" .DataType}}\r
{{- end}}\r
{{- range $tableRelation := .ManyToOne}}\r
	{{- range .Reference.Column}}\r
		{{- $dataType := (index $.Table.Columns .).DataType}}\r
	{{camelCase .}}: {{template "typescriptType" $dataType}}\r
	{{- end}}\r
{{- end}}\r
}\r
`;export{n as default};
