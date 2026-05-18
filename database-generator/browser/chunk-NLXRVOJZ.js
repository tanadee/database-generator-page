import"./chunk-DGAILPFQ.js";var n=`{{- define "joinColumnsReference"}}\r
	{{- $referencedColumnName := .ReferenceColumn}}\r
	{{- $ColumnLen := len .Column}}\r
	{{- range $joinColumnIndex, $joinColumn := .Column}}\r
		@JoinColumn(name="{{$joinColumn}}", referencedColumnName="{{index $referencedColumnName $joinColumnIndex}}")\r
		{{- if ne ($joinColumnIndex) (add $ColumnLen -1)}},{{end}}\r
	{{- end}}\r
{{- end -}}\r
import java.time.Instant;\r
import java.io.Serializable;\r
import java.util.ArrayList;\r
import java.util.List;\r
import jakarta.persistence.Column;\r
import jakarta.persistence.Entity;\r
import jakarta.persistence.FetchType;\r
import jakarta.persistence.GeneratedValue;\r
import jakarta.persistence.GenerationType;\r
import jakarta.persistence.Id;\r
import jakarta.persistence.JoinColumn;\r
import jakarta.persistence.JoinColumns;\r
import jakarta.persistence.JoinTable;\r
import jakarta.persistence.ManyToOne;\r
import jakarta.persistence.ManyToMany;\r
import jakarta.persistence.OneToMany;\r
import jakarta.persistence.SequenceGenerator;\r
import jakarta.persistence.Table;\r
\r
@Entity\r
@Table(name="{{.Table.Name}}")\r
public class {{$EntityTypeName}} extends AuditData implements Serializable {\r
	private static final long serialVersionUID = 1L;\r
{{- range .Table.Columns}}\r
	{{- if and .Reference (not .Primary)}}\r
		{{- continue}}\r
	{{- end}}\r
	{{- if .Primary}}\r
	@Id\r
		{{- if not .AutoIncrement}}\r
	@GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "{{$.Table.Name}}_SEQ")\r
	@SequenceGenerator(name="{{$.Table.Name}}_SEQ", sequenceName="{{$.Table.Name}}_SEQ", initialValue = 1, allocationSize = 1)\r
		{{- end}}\r
	{{- end}}\r
	@Column(name="{{.Name}}") // Database's type is {{.DataType.Name}}\r
	private {{template "javaType" .DataType}} {{camelCase .Name}};\r
	public {{template "javaType" .DataType}} get{{CamelCase .Name}}() {\r
		return this.{{camelCase .Name}};\r
	}\r
	public void set{{CamelCase .Name}}({{template "javaType" .DataType}} {{camelCase .Name}}) {\r
		this.{{camelCase .Name}} = {{camelCase .Name}};\r
	}\r
{{- end}}\r
{{- range .ManyToOne}}\r
	{{- $fieldName := .Name}}\r
	{{- if eq (len .Reference.Column) 1}}\r
		{{- $fieldName = index .Reference.Column 0}}\r
		{{- $fieldName = slice $fieldName 0 (add (len $fieldName) -3)}}\r
	{{- end}}\r
	@ManyToOne(fetch=FetchType.LAZY)\r
	@JoinColumns({\r
		{{- template "joinColumnsReference" .Reference}}\r
	})\r
	private {{CamelCase .Name}} {{camelCase $fieldName}};\r
	public {{CamelCase .Name}} get{{CamelCase $fieldName}}() {\r
		return this.{{camelCase $fieldName}};\r
	}\r
	public void set{{CamelCase $fieldName}}({{CamelCase .Name}} {{camelCase $fieldName}}) {\r
		this.{{camelCase $fieldName}} = {{camelCase $fieldName}};\r
	}\r
{{- end}}\r
{{- range .OneToMany}}\r
	@OneToMany(fetch=FetchType.LAZY)\r
	@JoinColumns({\r
		{{- template "joinColumnsReference" .Reference}}\r
	})\r
	private List<{{CamelCase .Name}}> {{camelCase .Name}} = new ArrayList<>();\r
	public List<{{CamelCase .Name}}> get{{CamelCase .Name}}() {\r
		return this.{{camelCase .Name}};\r
	}\r
	public void set{{CamelCase .Name}}(List<{{CamelCase .Name}}> {{camelCase .Name}}) {\r
		this.{{camelCase .Name}} = {{camelCase .Name}};\r
	}\r
{{- end}}\r
{{- range .ManyToMany}}\r
	@ManyToMany(fetch=FetchType.LAZY)\r
	@JoinTable(\r
		name={{.BridgeRelation.Name}},\r
		joinColumns={\r
			{{- template "joinColumnsReference" .BridgeRelation.Reference}}\r
		},\r
		inverseJoinColumns={\r
			{{- template "joinColumnsReference" .TargetRelation.Reference}}\r
		}\r
	)\r
	{{- $targetName := .TargeteRelation.Name}}\r
	private List<{{CamelCase $targetName}}> {{camelCase $targetName}} = new ArrayList<>();\r
	public List<{{CamelCase .Name}}> get{{CamelCase .Name}}() {\r
		return this.{{camelCase .Name}};\r
	}\r
	public void set{{CamelCase .Name}}(List<{{CamelCase .Name}}> {{camelCase .Name}}) {\r
		this.{{camelCase .Name}} = {{camelCase .Name}};\r
	}\r
{{- end}}\r
}\r
`;export{n as default};
