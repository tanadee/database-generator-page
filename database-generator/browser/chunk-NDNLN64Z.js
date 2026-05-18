import"./chunk-DGAILPFQ.js";var r=`import java.util.ArrayList;\r
import java.util.List;\r
import java.util.Optional;\r
import java.util.stream.Collectors;\r
\r
import org.slf4j.Logger;\r
import org.slf4j.LoggerFactory;\r
import org.springframework.dao.DataIntegrityViolationException;\r
import org.springframework.data.domain.Sort;\r
import org.springframework.data.domain.Sort.Order;\r
import org.springframework.data.jpa.domain.Specification;\r
import org.springframework.stereotype.Service;\r
import org.springframework.transaction.annotation.Transactional;\r
\r
import jakarta.persistence.EntityManager;\r
import jakarta.persistence.criteria.CriteriaBuilder;\r
import jakarta.persistence.criteria.CriteriaQuery;\r
import jakarta.persistence.criteria.JoinType;\r
import jakarta.persistence.criteria.Predicate;\r
import jakarta.persistence.criteria.Root;\r
import jakarta.persistence.criteria.Subquery;\r
\r
@Service\r
@Transactional\r
public class {{$EntityTypeName}}Service {\r
	private static final Logger log = LoggerFactory.getLogger({{$EntityTypeName}}Service.class);\r
	\r
	private {{$EntityTypeName}}Repository repository;\r
	private EntityManager entityManager;\r
\r
	public {{$EntityTypeName}}Service(\r
			{{$EntityTypeName}}Repository repository,\r
			EntityManager entityManager\r
	) {\r
		this.repository = repository;\r
		this.entityManager = entityManager;\r
	}\r
\r
	public {{$EntityTypeName}}Dto get({{template "singleJavaType" $.PrimaryKeyType}} id) {\r
		return {{$EntityTypeName}}Dto.from(findByIdOrThrow(id, "get"));\r
	}\r
	\r
	public {{$EntityTypeName}}Dto create({{$EntityTypeName}}Dto record) {\r
		{{$EntityTypeName}} entity = new {{$EntityTypeName}}();\r
		record.to(entity, this.entityManager);\r
		return {{$EntityTypeName}}Dto.from(repository.save(entity));\r
	}\r
	\r
	public {{$EntityTypeName}}Dto update({{template "singleJavaType" $.PrimaryKeyType}} id, {{$EntityTypeName}}Dto record) {		\r
		{{$EntityTypeName}} entity = findByIdOrThrow(id, "update");\r
		record.to(entity, this.entityManager);\r
		return {{$EntityTypeName}}Dto.from(repository.save(entity));\r
	}\r
\r
	public {{template "singleJavaType" $.PrimaryKeyType}} delete({{template "singleJavaType" $.PrimaryKeyType}} id) {\r
		{{$EntityTypeName}} entity = findByIdOrThrow(id, "delete");\r
		repository.delete(entity);\r
		return id;\r
	}\r
	\r
	private {{$EntityTypeName}} findByIdOrThrow({{template "singleJavaType" $.PrimaryKeyType}} id, String caller) {\r
		return repository.findById(id).orElseThrow(() -> {\r
			return new RuntimeException(caller + ": can't find entity entity with id " + id);\r
		});\r
	}\r
}\r
`;export{r as default};
