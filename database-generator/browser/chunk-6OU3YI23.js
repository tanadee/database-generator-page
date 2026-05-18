import"./chunk-DGAILPFQ.js";var i=`@Service\r
public class {{$EntityTypeName}}RestService implements RestfulService<{{template "singleJavaType" .PrimaryKeyType}}, {{$EntityTypeName}}Dto, Map<String,List<String>>> {\r
	\r
	{{$EntityTypeName}}Repository {{$entityTypeName}}Repository;\r
	DtoToEntityMapper dtoToEntityMapper;\r
\r
	@Autowired\r
	public {{$EntityTypeName}}RestService({{$EntityTypeName}}Repository {{$entityTypeName}}Repository, DtoToEntityMapper dtoToEntityMapper) {\r
		this.{{$entityTypeName}}Repository = {{$entityTypeName}}Repository;\r
		this.dtoToEntityMapper = dtoToEntityMapper;\r
	}\r
	\r
	@Override\r
	public RestfulOperationFlags getSupportedRestfulOperation() {\r
		RestfulOperationFlags flags = new RestfulOperationFlags();\r
		flags.set(RestfulOperationFlags.DELETE_BY_ID);\r
		flags.set(RestfulOperationFlags.PUT_BY_ID);\r
		flags.set(RestfulOperationFlags.POST);\r
		flags.set(RestfulOperationFlags.PATCH_BY_ID);\r
		return flags;\r
	}\r
\r
	@Override\r
	public String getBaseResourceRelativePath() {\r
		return "/{{$entityTypeName}}";\r
	}\r
\r
	@Override\r
	@Transactional\r
	public void putById(RequestContext<Map<String, List<String>>> context, {{template "singleJavaType" .PrimaryKeyType}} id, {{$EntityTypeName}}Dto model) throws Exception {\r
		{{$EntityTypeName}} entity = {{$entityTypeName}}Repository.findById(id).orElseThrow(RuntimeException::new);\r
		dtoToEntityPipeEntityManagerPersist(model, entity);\r
	}\r
	\r
	@Override\r
	@Transactional\r
	public Long post(RequestContext<Map<String, List<String>>> context, {{$EntityTypeName}}Dto model) throws Exception {\r
		{{$EntityTypeName}} entity = new {{$EntityTypeName}}();\r
		dtoToEntityPipeEntityManagerPersist(model, entity);\r
		return entity.getId();\r
	}\r
	\r
	@Override\r
	@Transactional\r
	public void patchById(RequestContext<Map<String, List<String>>> context, {{$EntityTypeName}} id, JsonNode node) throws Exception {\r
		{{$EntityTypeName}} entity = {{$entityTypeName}}Repository.findById(id).orElseThrow(RuntimeException::new);\r
		jsonNodeToEntityPipeEntityManagerPersist(node, entity);\r
	}\r
	\r
	@Override\r
	@Transactional\r
	public boolean deleteById(RequestContext<Map<String, List<String>>> context, {{template "singleJavaType" .PrimaryKeyType}} id) throws Exception {\r
		Optional<{{$EntityTypeName}}> oEntity = {{$entityTypeName}}Repository.findById(id);\r
		if (oEntity.isPresent()) {\r
			{{.Table.TypeName | firstToLower}}Repository.delete(oEntity.get());\r
			return true;\r
		}\r
		return false;\r
	}\r
\r
	void dtoToEntityPipeEntityManagerPersist({{$EntityTypeName}}Dto dto, {{$EntityTypeName}} entity) throws Exception {\r
		dtoToEntity(dto, entity);\r
		{{$entityTypeName}}Repository.save(entity);\r
		\r
		//side effect\r
		sideEffect(entity);\r
	}\r
\r
	void jsonNodeToEntityPipeEntityManagerPersist(JsonNode node, {{$EntityTypeName}} entity) throws Exception {\r
		jsonToEntity(node, entity);\r
		{{$entityTypeName}}Repository.save(entity);\r
		\r
		//side effect\r
		sideEffect(entity);\r
	}\r
\r
	public void sideEffect({{$EntityTypeName}} entity) throws Exception {}\r
\r
	public void dtoToEntity({{$EntityTypeName}}Dto dto, {{$EntityTypeName}} entity) {\r
		dtoToEntityMapper.mapDtoToEntity(dto, entity);\r
	}\r
	public void jsonToEntity(JsonNode node, {{$EntityTypeName}} entity) {\r
		dtoToEntityMapper.mapJsonToEntity(node, entity);\r
	}\r
}\r
`;export{i as default};
