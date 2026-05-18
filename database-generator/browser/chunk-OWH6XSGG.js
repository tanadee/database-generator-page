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
	private StructureServiceHelper helper;\r
	private StructureCodeService structureCodeService;\r
	private EntityManager entityManager;\r
	\r
	private static final String STRUCTER_CODE = "01"; CHANGE_THIS_LINE\r
\r
	public {{$EntityTypeName}}Service(\r
			{{$EntityTypeName}}Repository repository,\r
			StructureServiceHelper helper,\r
			StructureCodeService structureCodeService,\r
			EntityManager entityManager\r
	) {\r
		this.repository = repository;\r
		this.helper = helper;\r
		this.structureCodeService = structureCodeService;\r
		this.entityManager = entityManager;\r
	}\r
	\r
	public List<{{$EntityTypeName}}Dto> findAllAndFilter({{$EntityTypeName}}FilterDto filter) {\r
		String catName = null;\r
		String itemName = null;\r
\r
		if (filter != null) {\r
			RestManager rm = RestManager.getInstance();\r
			\r
			if (filter.catName() != null) {\r
//				StructureValidationUtil.validateName(rm, filter.catName(), "catName");\r
				catName = StructureValidationUtil.formatSearchTerm(filter.catName().toLowerCase());\r
			}\r
			\r
			if (filter.itemName() != null) {\r
//				StructureValidationUtil.validateName(rm, filter.itemName(), "itemName");\r
				itemName = StructureValidationUtil.formatSearchTerm(filter.itemName().toLowerCase());\r
			}\r
			\r
			helper.throwIfFieldError(rm);\r
		}\r
\r
		final String finalCatName = catName;\r
		final String finalItemName = itemName;\r
		final String criteriaId = filter.criteriaId();\r
		\r
		List<{{$EntityTypeName}}> result = repository.findAll(new Specification<>() {\r
			private static final long serialVersionUID = 1L;\r
			@Override\r
			public Predicate toPredicate(Root<{{$EntityTypeName}}> root, CriteriaQuery<?> query,\r
					CriteriaBuilder criteriaBuilder) {\r
				List<Predicate> predicates = new ArrayList<>();\r
				predicates.add(criteriaBuilder.equal(root.get("level"), 1));\r
				if (finalItemName != null && !finalItemName.isBlank()) {\r
					Subquery<{{$EntityTypeName}}> subquery = query.subquery({{$EntityTypeName}}.class);\r
					Root<{{$EntityTypeName}}> subqueryRoot = subquery.from({{$EntityTypeName}}.class);\r
					subquery.select(subqueryRoot);\r
					Predicate childNameLike = criteriaBuilder.like(criteriaBuilder.lower(subqueryRoot.get("name")), finalItemName);\r
					Predicate isChild = criteriaBuilder.equal(subqueryRoot.get("parent"), root);\r
					subquery.where(criteriaBuilder.and(childNameLike, isChild));\r
					predicates.add(criteriaBuilder.exists(subquery));\r
				}\r
				if (finalCatName != null && !finalCatName.isBlank()) {\r
					predicates.add(criteriaBuilder.like(criteriaBuilder.lower(root.get("name")), finalCatName));\r
				}\r
				Predicate level1 = criteriaBuilder.and(predicates.toArray(new Predicate[predicates.size()]));\r
				predicates.clear();\r
				predicates.add(criteriaBuilder.equal(root.get("level"), 2));\r
				if (finalItemName != null && !finalItemName.isBlank()) {\r
					predicates.add(criteriaBuilder.like(criteriaBuilder.lower(root.get("name")), finalItemName));\r
				}\r
				if (finalCatName != null && !finalCatName.isBlank()) {\r
					predicates.add(criteriaBuilder.like(criteriaBuilder.lower(root.join("parent", JoinType.LEFT).get("name")), finalCatName));\r
				}\r
				Predicate level2 = criteriaBuilder.and(predicates.toArray(new Predicate[predicates.size()]));\r
				predicates.clear();\r
				predicates.add(criteriaBuilder.or(level1,level2));\r
				if (criteriaId != null && !criteriaId.isBlank()) {\r
					predicates.add(criteriaBuilder.equal(root.join("criteria").get("boqCriteriaId"), criteriaId));\r
				}\r
				return criteriaBuilder.and(predicates.toArray(new Predicate[predicates.size()]));\r
			}\r
		}, Sort.by(Order.asc("code")));\r
\r
		return result.stream()\r
				.map({{$EntityTypeName}}Dto::from)\r
				.collect(Collectors.toList());\r
	}\r
	\r
	public {{$EntityTypeName}}Dto create({{$EntityTypeName}}Dto record) {\r
		RestManager rm = RestManager.getInstance();\r
		 \r
		validateFieldsForCreate(record);\r
		\r
		helper.validateUniqueCode(record.getCode(), () -> repository.existsByCode(record.getCode()), "{{$EntityTypeName}}Service::create");\r
\r
		{{$EntityTypeName}} entity = new {{$EntityTypeName}}();\r
		\r
		helper.throwIfAnyError(rm);\r
\r
		record.to(entity, this.entityManager);\r
\r
		if (entity.getCriteria() != null) {\r
			entity.setCriteria(entityManager.getReference(RdbBoqCriteria.class, entity.getCriteria().getBoqCriteriaId()));\r
		}\r
		if (entity.getFactorFType() != null) {\r
			entity.setFactorFType(entityManager.getReference(FactorFType.class, entity.getFactorFType().getTypeId()));\r
		}\r
		if (entity.getUnit() != null) {\r
			entity.setUnit(entityManager.getReference(MasterUnit.class, entity.getUnit().getUnitId()));\r
		}\r
		\r
		if (entity.getParent() != null) {\r
			entity.setParent(repository.getReferenceById(entity.getParent().getId()));\r
			String codePrefix = STRUCTER_CODE + entity.getCriteria().getBoqCriteriaCode() + Optional.ofNullable(entity.getFactorFType()).map(FactorFType::getCode).orElse("0") + entity.getParent().getCode().substring(5, 7);\r
			entity.setCode(this.structureCodeService.getStructureCode(codePrefix, "xxxxx")); CHANGE_THIS_LINE\r
		} else {\r
			String codePrefix = STRUCTER_CODE + entity.getCriteria().getBoqCriteriaCode() + Optional.ofNullable(entity.getFactorFType()).map(FactorFType::getCode).orElse("0");\r
			entity.setCode(this.structureCodeService.getStructureCode(codePrefix, "xx") + "00000"); CHANGE_THIS_LINE\r
		}\r
\r
		return saveAndMap(entity, record.getCode());\r
	}\r
	\r
	public {{$EntityTypeName}}Dto update({{template "singleJavaType" $.PrimaryKeyType}} id, {{$EntityTypeName}}Dto record) {		\r
		{{$EntityTypeName}} entity = findByIdOrThrow(id, "update");\r
		\r
		validateFieldsForUpdate(record);\r
		\r
		RestManager rm = RestManager.getInstance();\r
		\r
		if (!entity.getCode().equals(record.getCode())) {\r
			rm.addFieldErrorbyProperty("code", "app.structure.edit-code-not-allowed", record.getCode());\r
		}\r
		\r
		helper.throwIfFieldError(rm);\r
\r
		record.to(entity, this.entityManager);\r
		\r
		return saveAndMap(entity, entity.getCode());\r
	}\r
\r
	public {{$EntityTypeName}}Dto updateStatus({{template "singleJavaType" $.PrimaryKeyType}} id, {{$EntityTypeName}}Dto record) {		\r
		{{$EntityTypeName}} entity = findByIdOrThrow(id, "updateStatus");\r
		\r
		record.to(entity, this.entityManager);\r
		\r
		repository.save(entity);\r
		cascadeStatus(id, record.getIsActive());\r
		\r
		return {{$EntityTypeName}}Dto.from(entity);\r
	}\r
\r
	public {{template "singleJavaType" $.PrimaryKeyType}} delete({{template "singleJavaType" $.PrimaryKeyType}} id) {\r
		{{$EntityTypeName}} entity = findByIdOrThrow(id, "delete");\r
		\r
		if (entity.getInUsed().size() > 0) {\r
			helper.throwDeleteError(entity.getCode());\r
		}\r
\r
		if (entity.getLevel() == 1) {\r
			List<{{$EntityTypeName}}> children = repository.findByParentId(id);\r
			for ({{$EntityTypeName}} child : children) {\r
				if (child.getInUsed().size() > 0) {\r
					helper.throwDeleteError(child.getCode());\r
				}\r
			}\r
			repository.deleteAll(children);\r
		}\r
\r
		repository.delete(entity);\r
		return id;\r
	}\r
	\r
	private void validateFieldsForCreate({{$EntityTypeName}}Dto record) {\r
		RestManager rm = RestManager.getInstance();\r
		if (record.getLevel() == 2) {\r
			StructureValidationUtil.validateStartDate(rm, record.getStartDate());\r
		}\r
		performCommonValidation(rm, record);\r
		helper.throwIfFieldError(rm);\r
	}\r
\r
	private void validateFieldsForUpdate({{$EntityTypeName}}Dto record) {\r
		RestManager rm = RestManager.getInstance();\r
		performCommonValidation(rm, record);\r
		helper.throwIfFieldError(rm);\r
	}\r
\r
	private void performCommonValidation(RestManager rm, {{$EntityTypeName}}Dto record) {\r
		StructureValidationUtil.validateName(rm, record.getName(), "name");\r
		StructureValidationUtil.validateDescription(rm, record.getDescription());\r
		CHANGE_THIS_FUNCTION\r
	}\r
\r
	private void cascadeStatus({{template "singleJavaType" $.PrimaryKeyType}} parentId, boolean isActive) {\r
		repository.findByParentId(parentId).forEach(child -> {\r
			child.setIsActive(isActive);\r
			repository.save(child);\r
			cascadeStatus(child.getId(), isActive);\r
		});\r
	}\r
	\r
	private {{$EntityTypeName}}Dto saveAndMap({{$EntityTypeName}} entity, String codeForLog) {\r
		try {\r
			return {{$EntityTypeName}}Dto.from(repository.save(entity));\r
		} catch (DataIntegrityViolationException e) {\r
			log.error("[{{$EntityTypeName}}Service::saveAndMap] DB unique violation for code: {}", codeForLog);\r
			RestManager rm = RestManager.getInstance();\r
			rm.addFieldErrorbyProperty("code", "app.structure.duplicated-code", new Object[]{codeForLog}, codeForLog);\r
			throw new RestException(null, rm.getApiFieldErrors(), null);\r
		}\r
	}\r
	\r
	private {{$EntityTypeName}} findByIdOrThrow({{template "singleJavaType" $.PrimaryKeyType}} id, String caller) {\r
		return repository.findById(id).orElseThrow(() -> {\r
			log.error("[{{$EntityTypeName}}Service::{}] Item not found for id: {}", caller, id);\r
			RestManager rm = RestManager.getInstance();\r
			rm.addGlobalErrorbyProperty("app.val-structure.item-not-found");\r
			return new RestException(rm.getApiGlobalErrors(), null, null);\r
		});\r
	}\r
}\r
`;export{r as default};
