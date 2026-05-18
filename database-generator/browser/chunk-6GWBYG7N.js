import"./chunk-DGAILPFQ.js";var n=`{{- define "javaType"}}\r
	{{- if eq .Name "BIGINT"}}Long\r
	{{- else if eq .Name "INTEGER"}}Integer\r
	{{- else if eq .Name "CHARACTER"}}Character\r
	{{- else if eq .Name "VARCHAR"}}String\r
	{{- else if eq .Name "VARGRAPHIC"}}String\r
	{{- else if eq .Name "TIMESTAMP"}}Instant\r
	{{- else if eq .Name "BOOLEAN"}}Boolean\r
	{{- else}}{{.Name}}\r
	{{- end}}\r
{{- end}}\r
{{- define "singleJavaType"}}\r
	{{- range .}}\r
		{{- template "javaType" .}}\r
		{{- break}}\r
	{{- else -}}\r
		Void\r
	{{- end}}\r
{{- end}}\r
{{- $EntityTypeName := CamelCase .Table.Name}}\r
{{- $entityTypeName := camelCase .Table.Name}}\r
{{- "" -}}`;export{n as default};
