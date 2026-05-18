import"./chunk-DGAILPFQ.js";var r=`import java.util.List;\r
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
@RequestMapping("/pb/standard-code/code-01") CHANGE_THIS_LINE\r
public class {{$EntityTypeName}}Controller {\r
	private static final Logger log = LoggerFactory.getLogger({{$EntityTypeName}}Controller.class);\r
\r
	private {{$EntityTypeName}}Service service;\r
\r
	public {{$EntityTypeName}}Controller({{$EntityTypeName}}Service service) {\r
		this.service = service;\r
	}\r
	\r
	@PostMapping("/list")\r
	public ResponseEntity<List<{{$EntityTypeName}}Dto>> findAllAndFilter(\r
			@RequestBody(required = false) {{$EntityTypeName}}FilterDto filter) {\r
		log.info("[{{$EntityTypeName}}Controller::findAllAndFilter] with request filter: {}", filter);\r
		return ResponseEntity.ok(service.findAllAndFilter(filter));\r
	}\r
\r
	@PostMapping\r
	public ResponseEntity<{{$EntityTypeName}}Dto> create(@RequestBody {{$EntityTypeName}}Dto record) {\r
		log.info("[{{$EntityTypeName}}Controller::create] with request body: {}", record.toString());\r
		return ResponseEntity.status(HttpStatus.CREATED).body(service.create(record));\r
	}\r
\r
	@PostMapping("/{id}/update")\r
	public ResponseEntity<{{$EntityTypeName}}Dto> update(@PathVariable Long id, @RequestBody {{$EntityTypeName}}Dto record) {\r
		log.info("[{{$EntityTypeName}}Controller::update] with request body: {}", record.toString());\r
		return ResponseEntity.ok(service.update(id, record));\r
	}\r
\r
	@PostMapping("/{id}/status")\r
	public ResponseEntity<{{$EntityTypeName}}Dto> updateStatus(@PathVariable Long id, @RequestBody {{$EntityTypeName}}Dto record) {\r
		log.info("[{{$EntityTypeName}}Controller::updateStatus] with request body: {}", record.toString());\r
		return ResponseEntity.ok(service.updateStatus(id, record));\r
	}\r
\r
	@PostMapping("/{id}/delete")\r
	public ResponseEntity<Long> delete(@PathVariable Long id) {\r
		log.info("[{{$EntityTypeName}}Controller::delete] with request id: {}", id);\r
		return ResponseEntity.ok(service.delete(id));\r
	}\r
}\r
`;export{r as default};
