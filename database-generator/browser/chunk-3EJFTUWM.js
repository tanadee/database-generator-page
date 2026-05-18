import"./chunk-DGAILPFQ.js";var l=`{{- "" -}}\r
helloTemplate\r
TableName {{.Table.Name}}\r
{{- range $columnName, $column := .Table.Columns}}\r
	{{$columnName}}\r
	{{- with $column.DataType}}\r
		{{- ""}} {{.Name}}\r
		{{- with .Spec}}\r
			{{- ""}}({{.}})\r
		{{- end}}\r
	{{- end}}\r
{{- end}}\r
{{- "" -}}\r
`;export{l as default};
