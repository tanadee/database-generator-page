import"./chunk-DGAILPFQ.js";var i=`import java.util.List;\r
\r
import org.springframework.data.jpa.repository.JpaRepository;\r
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;\r
import org.springframework.stereotype.Repository;\r
\r
@Repository\r
public interface {{$EntityTypeName}}Repository extends JpaRepository<{{$EntityTypeName}},{{template "singleJavaType" $.PrimaryKeyType}}>, JpaSpecificationExecutor<{{$EntityTypeName}}> {\r
    \r
    List<{{$EntityTypeName}}> findByParentId({{template "singleJavaType" $.PrimaryKeyType}} parentId);\r
    \r
    boolean existsByCode(String code);\r
}\r
`;export{i as default};
