import"./chunk-DGAILPFQ.js";var t=`import java.util.List;\r
\r
import org.springframework.data.jpa.repository.JpaRepository;\r
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;\r
import org.springframework.stereotype.Repository;\r
\r
@Repository\r
public interface {{$EntityTypeName}}Repository extends JpaRepository<{{$EntityTypeName}},{{template "singleJavaType" $.PrimaryKeyType}}>, JpaSpecificationExecutor<{{$EntityTypeName}}> {\r
}\r
`;export{t as default};
