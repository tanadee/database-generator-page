import"./chunk-DGAILPFQ.js";var t=`{{- define "typescriptType"}}\r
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
import { TreeNode } from "shared-lib"\r
\r
export type {{CamelCase $.Table.Name}} = {{CamelCase $.Table.Name}}PersistData & {\r
{{- range .Table.Column}}\r
	{{- if .Reference}}\r
		{{- continue}}\r
	{{- else if .Primary}}\r
	{{camelCase .Name}}: {{template "typescriptType" .DataType}}\r
	{{- else}}\r
		{{- continue}}\r
	{{- end}}\r
{{- end}}\r
	createdBy:   string\r
	createdDate: string\r
	updatedBy:   string\r
	updatedDate: string\r
}\r
\r
export interface {{CamelCase $.Table.Name}}PersistData {\r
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
\r
export interface {{CamelCase $.Table.Name}}Filter {\r
	catName: string\r
	itemName: string\r
}\r
\r
export interface {{CamelCase $.Table.Name}}Node extends TreeNode<{{CamelCase $.Table.Name}}Node>{\r
	data: {{CamelCase $.Table.Name}}\r
}\r
`;export{t as default};
