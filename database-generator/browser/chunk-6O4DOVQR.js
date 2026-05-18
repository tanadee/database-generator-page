import"./chunk-DGAILPFQ.js";var t=`import java.time.Instant;\r
import jakarta.persistence.EntityManager;\r
\r
public class {{$EntityTypeName}}Dto {\r
{{- range .Table.Columns}}\r
	{{- if and .Reference (not .Primary)}}\r
		{{- continue}}\r
	{{- end}}\r
	private {{template "javaType" .DataType}} {{camelCase .Name}};\r
	public {{template "javaType" .DataType}} get{{CamelCase .Name}}() {\r
		return this.{{camelCase .Name}};\r
	}\r
	public void set{{CamelCase .Name}}({{template "javaType" .DataType}} {{camelCase .Name}}) {\r
		this.{{camelCase .Name}} = {{camelCase .Name}};\r
	}\r
{{- end}}\r
{{- range $tableRelation := .ManyToOne}}\r
	{{- range $columnIndex, $columnName := .Reference.Column}}\r
		{{- $dataType := (index $.Table.Columns $columnName).DataType}}\r
	private {{template "javaType" $dataType}} {{camelCase $columnName}};\r
	public {{template "javaType" $dataType}} get{{CamelCase $columnName}}() {\r
		return this.{{camelCase $columnName}};\r
	}\r
	public void set{{CamelCase $columnName}}({{template "javaType" $dataType}} {{camelCase $columnName}}) {\r
		this.{{camelCase $columnName}} = {{camelCase $columnName}};\r
	}\r
	{{- end}}\r
{{- end}}\r
\r
	private String createdBy;\r
	public String getCreatedBy() {\r
		return this.createdBy;\r
	}\r
	public void setCreatedBy(String createdBy) {\r
		this.createdBy = createdBy;\r
	}\r
	private Instant createdDate;\r
	public Instant getCreatedDate() {\r
		return this.createdDate;\r
	}\r
	public void setCreatedDate(Instant createdDate) {\r
		this.createdDate = createdDate;\r
	}\r
	private String updatedBy;\r
	public String getUpdatedBy() {\r
		return this.updatedBy;\r
	}\r
	public void setUpdatedBy(String updatedBy) {\r
		this.updatedBy = updatedBy;\r
	}\r
	private Instant updatedDate;\r
	public Instant getUpdatedDate() {\r
		return this.updatedDate;\r
	}\r
	public void setUpdatedDate(Instant updatedDate) {\r
		this.updatedDate = updatedDate;\r
	}\r
\r
	public static {{$EntityTypeName}}Dto from({{$EntityTypeName}} entity) {\r
		{{$EntityTypeName}}Dto dto = new {{$EntityTypeName}}Dto();\r
{{- range .Table.Columns}}\r
	{{- if and .Reference (not .Primary)}}\r
		{{- continue}}\r
	{{- end}}\r
		dto.set{{CamelCase .Name}}(entity.get{{CamelCase .Name}}());\r
{{- end}}\r
{{- range $tableRelation := .ManyToOne}}\r
	{{- $tableName := .Name}}\r
	{{- $fieldName := .Name}}\r
	{{- if eq (len .Reference.Column) 1}}\r
		{{- $fieldName = index .Reference.Column 0}}\r
		{{- $fieldName = slice $fieldName 0 (lastIndex $fieldName "_")}}\r
	{{- end}}\r
	{{- range $referenceIndex, $referenceColumnName:= .Reference.ReferenceColumn}}\r
		{{- $columnName := index $tableRelation.Reference.Column $referenceIndex}}\r
		if (entity.get{{CamelCase $fieldName}}() != null) {\r
			dto.set{{CamelCase $columnName}}(entity.get{{CamelCase $fieldName}}().get{{CamelCase $referenceColumnName}}());\r
		}\r
	{{- end}}\r
{{- end}}\r
		dto.setCreatedBy(entity.getCreatedBy());\r
		dto.setCreatedDate(entity.getCreatedDate());\r
		dto.setUpdatedBy(entity.getUpdatedBy());\r
		dto.setUpdatedDate(entity.getUpdatedDate());\r
		return dto;\r
	}\r
\r
	public void to({{$EntityTypeName}} entity, EntityManager entityManager) {\r
{{- range .Table.Columns}}\r
	{{- if and .Reference (not .Primary)}}\r
		{{- continue}}\r
	{{- else if .Primary}}\r
		{{- continue}}\r
	{{- end}}\r
		entity.set{{CamelCase .Name}}(this.get{{CamelCase .Name}}());\r
{{- end}}\r
{{- range $tableRelation := .ManyToOne}}\r
	{{- $tableName := .Name}}\r
	{{- $fieldName := .Name}}\r
	{{- if eq (len .Reference.Column) 1}}\r
		{{- $fieldName = index .Reference.Column 0}}\r
		{{- $fieldName = slice $fieldName 0 (lastIndex $fieldName "_")}}\r
	{{- end}}\r
	{{- range $referenceIndex, $referenceColumnName := .Reference.ReferenceColumn}}\r
		{{- $columnName := index $tableRelation.Reference.Column $referenceIndex}}\r
		if (this.get{{CamelCase $columnName}}() != null) {\r
			entity.set{{CamelCase $fieldName}}(entityManager.getReference(this.get{{CamelCase $columnName}}()));\r
		}\r
	{{- end}}\r
{{- end}}\r
	}\r
}\r
`;export{t as default};
