using {datab as d} from '../db/schema';

service MyService {

    entity students as projection on d.Student;

}