import"./chunk-DGAILPFQ.js";var i=`import java.util.List;\r
import org.slf4j.Logger;\r
import org.slf4j.LoggerFactory;\r
import org.springframework.http.HttpStatus;\r
import org.springframework.http.ResponseEntity;\r
import org.springframework.web.bind.annotation.PathVariable;\r
import org.springframework.web.bind.annotation.PostMapping;\r
import org.springframework.web.bind.annotation.RequestBody;\r
import org.springframework.web.bind.annotation.RequestMapping;\r
import org.springframework.web.bind.annotation.RestController;\r
\r
@RestController\r
@RequestMapping("{{kebabCase $.Table.Name}}")\r
public class {{$EntityTypeName}}Controller {\r
	private static final Logger log = LoggerFactory.getLogger({{$EntityTypeName}}Controller.class);\r
\r
	private {{$EntityTypeName}}Service service;\r
\r
	public {{$EntityTypeName}}Controller({{$EntityTypeName}}Service service) {\r
		this.service = service;\r
	}\r
\r
	@GetMapping("/{id}")\r
	public ResponseEntity<{{$EntityTypeName}}Dto> get(@PathVariable {{template "singleJavaType" $.PrimaryKeyType}} id) {\r
		return ResponseEntity.ok(service.get(id));\r
	}\r
\r
	@PostMapping\r
	public ResponseEntity<{{$EntityTypeName}}Dto> post(@RequestBody {{$EntityTypeName}}Dto dto) {\r
		return ResponseEntity.ok(service.create(dto));\r
	}\r
\r
	@PutMapping("/{id}")\r
	public ResponseEntity<{{$EntityTypeName}}Dto> put(@PathVariable {{template "singleJavaType" $.PrimaryKeyType}} id, @RequestBody {{$EntityTypeName}}Dto dto) {\r
		return ResponseEntity.ok(service.update(id, dto));\r
	}\r
\r
	@DeleteMapping("/{id}")\r
	public ResponseEntity<{{template "singleJavaType" $.PrimaryKeyType}}> delete(@PathVariable {{template "singleJavaType" $.PrimaryKeyType}} id) {\r
		return ResponseEntity.ok(service.delete(id));\r
	}\r
}\r
`;export{i as default};
